# Marketplace cart and checkout validation

Redeem **55 points per Saudi riyal** in whole blocks. A 550-point redemption should reduce a qualifying order by 10 SAR. Limit the discount to the order value, available balance and requested points. Leave any incomplete block in the member balance. Cart and checkout labels use the same conversion settings as the calculation.

## Earlier review

The public `/marketplace/cart` and `/marketplace/checkout` entry states were reviewed at desktop and mobile viewport sizes. Both routes retain the Arabic right-to-left hierarchy, present an explicit empty-cart route, and provide a clear path back to products.

These are acceptance criteria for a prototype. The revised tests have not been run. Checkout does not initiate real payments or debit real points.
