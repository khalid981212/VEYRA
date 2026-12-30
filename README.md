# Rivaro Rent

Vehicle rental platform for the UAE market. Rental companies manage their fleet, branches and bookings from a dashboard, and customers book from the website or the mobile app.

**[Watch the video](https://drive.google.com/file/d/1S_LfKhn9St14IXgkTiMh7rYJyHehiO5I/view)** · **[Read the case study](https://khalid98.com/projects/rivaro-rent)**

![Home page](docs/images/rivaro-rent-0.webp)

> **This is a showcase repository.** The full source code is private. What is published here is the rental pricing module in C#, the checkout and session part of the website in Next.js and TypeScript, their tests, and a write-up of how the platform prevents double booking. I can walk through the full code in an interview.
>
> `Veyra` is the internal name of the project in the code.

## The full platform

| Part | Built with |
|---|---|
| Business logic and data | .NET 10, EF Core, SQL Server, N-tier architecture |
| Dashboards for the platform, companies and branches | ASP.NET Core MVC |
| API for the website and the app | ASP.NET Core Web API, JWT |
| Customer website in Arabic and English | Next.js |
| Customer app | Flutter, Cubit |
| Payments | Stripe |

## What is in this repository

```
src/Veyra.Pricing/            the pricing rules, no database and no packages
tests/Veyra.Pricing.Tests/    their unit tests (xUnit)
web/                          Next.js, React and TypeScript: session, checkout, favorites
docs/double-booking.md        how two customers cannot book the same vehicle
```

The pricing rules worth looking at:

- **[RentalPriceCalculator](src/Veyra.Pricing/BL/Pricing/RentalPriceCalculator.cs)**: hourly, daily, weekly and monthly rates, seasons and weekends. An hourly rental never costs more than a full day.
- **[BookingPolicies](src/Veyra.Pricing/BL/Pricing/BookingPolicies.cs)**: refund percentage on cancellation, and late return fees with a daily cap.
- **[DeliveryPricing](src/Veyra.Pricing/BL/Pricing/DeliveryPricing.cs)**: estimated road distance and delivery fee.

The calculator is a pure function, so the company preview, the vehicle page and the booking itself all get the same price from the same code.

On the website side:

- **[Session route](web/src/app/bff/auth/[action]/route.ts)**: the refresh token stays in an HttpOnly cookie, so scripts in the page can never read it.
- **[HTTP client](web/src/shared/api/http.ts)**: requests that fail together share one session refresh, and a booking or payment that is sent again carries the same idempotency key.
- **[useCheckout](web/src/features/booking/hooks/useCheckout.ts)**: live price from the server with TanStack Query. If the price changed, the customer sees the new one before confirming.
- **[useFavorites](web/src/features/favorites/hooks/useFavorites.ts)**: optimistic update that goes back if the request fails.
- **[check-layers](web/scripts/check-layers.mjs)**: fails the check when a component calls the API directly instead of going through a hook.

## Run the tests

```
# .NET 10 SDK
dotnet test Veyra.Pricing.slnx

# Node.js 22
cd web && npm ci && npm run check && npm test
```

The `web` folder is part of a larger site, so it is here to be read and tested, not to be started.

Code comments and user messages are in Arabic, the main language of the product.

## Screenshots

| Vehicle page | Booking and price details |
|---|---|
| ![Vehicle page](docs/images/rivaro-rent-1.webp) | ![Booking details](docs/images/rivaro-rent-4.webp) |
| **Admin dashboard** | **Mobile app** |
| ![Admin dashboard](docs/images/rivaro-rent-2.webp) | ![Mobile app](docs/images/rivaro-rent-5.webp) |

## Author

Khalid Al-Rashid, Senior Full-Stack .NET Developer · [khalid98.com](https://khalid98.com) · [LinkedIn](https://www.linkedin.com/in/khalid-al-rashid-7820a4314/)

All rights reserved. See [LICENSE](LICENSE).
