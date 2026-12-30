# Rivaro Rent

Vehicle rental platform for the UAE market. Rental companies manage their fleet, branches and bookings from a dashboard, and customers book from the website or the mobile app.

**[Watch the video](https://drive.google.com/file/d/1S_LfKhn9St14IXgkTiMh7rYJyHehiO5I/view)** · **[Read the case study](https://khalid98.com/projects/rivaro-rent)**

![Home page](docs/images/rivaro-rent-0.webp)

> **This is a showcase repository.** The full source code is private. What is published here is the rental pricing module with its tests, and a write-up of how the platform prevents double booking. I can walk through the full code in an interview.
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
docs/double-booking.md        how two customers cannot book the same vehicle
```

The rules worth looking at:

- **[RentalPriceCalculator](src/Veyra.Pricing/BL/Pricing/RentalPriceCalculator.cs)**: hourly, daily, weekly and monthly rates, seasons and weekends. An hourly rental never costs more than a full day.
- **[BookingPolicies](src/Veyra.Pricing/BL/Pricing/BookingPolicies.cs)**: refund percentage on cancellation, and late return fees with a daily cap.
- **[DeliveryPricing](src/Veyra.Pricing/BL/Pricing/DeliveryPricing.cs)**: estimated road distance and delivery fee.

The calculator is a pure function, so the company preview, the vehicle page and the booking itself all get the same price from the same code.

## Run the tests

Requires the .NET 10 SDK.

```
dotnet test Veyra.Pricing.slnx
```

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
