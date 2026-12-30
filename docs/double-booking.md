# Preventing double booking

## The problem

Two customers open the same vehicle for the same dates and press "Book" at the same moment. Both requests check availability, both find the vehicle free, and both insert a booking.

Checking before inserting is not enough, because the other request can insert between the check and the insert.

## The solution

Each booking takes an exclusive SQL Server lock named after the vehicle, then checks again inside the same transaction. The lock belongs to the transaction, so it is released on commit or rollback.

```csharp
await _unitOfWork.BeginTransactionAsync();
try
{
    var resource = $"veyra:vehicle:{dto.VehicleId}";
    await _unitOfWork.ExecuteSqlAsync($"""
        DECLARE @r int;
        EXEC @r = sp_getapplock @Resource = {resource}, @LockMode = 'Exclusive', @LockOwner = 'Transaction', @LockTimeout = 10000;
        IF @r < 0 THROW 50001, 'vehicle lock timeout', 1;
        """);

    var taken = await _unitOfWork.Repository<TbBooking>().Query(asNoTracking: true)
        .AnyAsync(AvailabilityRules.ActiveBookingOverlapping(dto.VehicleId, p.PickupAt, p.ReturnAt));

    // taken → rollback and tell the customer to pick another time
    // free  → insert the booking and commit
}
```

This is an excerpt from the private repository, shortened to the part that matters.

- Bookings for **different vehicles** do not wait for each other, because the lock is per vehicle.
- A booking also blocks the **preparation time** before and after it, so the branch has time to get the vehicle ready.
- An unpaid booking stops blocking the vehicle when its payment window ends. If the customer has just started paying, it keeps blocking for a short grace period, so a late payment cannot confirm a vehicle that was given to someone else.

## The test

An integration test on a real SQL Server starts 12 requests together, from 12 customers, for the same vehicle and period:

```csharp
var attempts = seed.CustomerUserIds.Select(userId => Task.Run(async () =>
{
    await gate.Task;     // all requests start together
    await using var scope = db.NewScope();
    return await scope.Bookings.CreateAsync(seed.Request(daysAhead: 3, pickupHour: 10, days: 2), userId);
})).ToList();

gate.SetResult();
var results = await Task.WhenAll(attempts);

Assert.Single(results.Where(r => r.IsSuccess));
```

Exactly one succeeds. The other eleven get a clear message, and the database holds one booking.
