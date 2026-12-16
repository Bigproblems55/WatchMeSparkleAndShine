This is how to build a eccomerce website from scratch with Next.js
Deployed on -- 
  https://2025-ecom-nextjs-from-scratch-mbp8bynqk-nick-lacaprias-projects.vercel.app/
  https://2025-ecom-nextjs-from-scratch-r9j9ys7al-nick-lacaprias-projects.vercel.app/
  https://2025-ecom-nextjs-from-scratch-lu60on1wl-nick-lacaprias-projects.vercel.app/
If deployment does not work try adding 
  npm install --legacy-peer-deps as install command
If Prisma or native packages fail later, approve them with 
  npm install-scripts approve @prisma/engines bufferutil prisma unrs-resolver
An environment file can be configured but terminal environment injection is disabled. Enable "python.terminal.useEnvFile" to use environment variables from .env files in terminals. 
Teachers Edition: 
git@github.com:bradtraversy/prostore.git
Teachers Demo: 
  https://prostore-one.verel.app/z/h 
sfc is a fast way to get a component started in typscript easy with visual studio intellesense.
Using Neon with inside of Vercel
-------------------------------------------------------
Set up this Neon project in the current working directory.

1. `npm i -g neon@latest && neon login`
2. `neon skills -y`
3. `neon mcp -y`
4. `neon link --project-id dark-mouse-15307937 --branch production -y`
5. `neon config init`
6. Update `neon.ts`:

```ts
import { defineConfig } from "@neon/config/v1";

export default defineConfig({
  auth: true,
});
```
## when using stripe locally for webhooks do this 
npx stripe listen --all-snapshot --forward-to http://localhost:3000/api/webhooks/stripe
7. `neon deploy`
Neon Secrets

-----BEGIN PGP MESSAGE-----

jA0ECQMKCxVG0rsLSmT/0ukBWyePRzlfrMDj01TYzs6t1FaWdtkuMLJX1K+Pu2BI
8jAVzGb/NuRhgTQYUZNQmz0W2nkCKcVzYynLcCrQNLJrnc1yxPcI/BPHx5YRda4a
0SUC4NAc7ZoOuT8k0DbVVx+imICkDkkzexsmlX1/Wj95a/owAm0YuzasrKdu3AQq
bPWB4d8pIPMBIRjF4SI5i6jAyDsrkUCvHuPQxBWRS0zeyA2tVAa7t01YgmxhxTzx
Dhr/gf4HiEOYZk7S3YzgnZ78S3xBnmcHiRnO+3/N6yjNrndqGFoyLR7u9qohOMr/
dQxwFIwFk/CQPZh+wvU7S1tSvF/GSrc6CoihoIZIS7fPLqUtrvis2N9hCGL9P4bW
XOHtsPs6scxd3QxhKLq8V0Arv8sQfH8kjNwNs2Q/wPtPwB8mIf90JDRitr/r5dcu
8yb02DPxkqtIW+XLLQBX9FeBZA3Easd2rTVW2+xy+FQf5k4TRuVfEs+X9IH0JWVC
EZowYmsT1WZ/8lSCYoKokyltHQSpoX7CVh4C7IgnOR43WHBqKTcniR2TX3EMQrCY
/e98990+QDrsAqA2jO7x9Blgh3CsUiM0u8aMJWkN4oFYyzCKqQajTeCDU/1oCr9Q
p4y18e/LeoxsHAvPRGPbLKF5Nm5oob15Lh6oDZm124uQolRSV4nAUn4IdaoRxJY4
/sCwVzvY8pvKpli3FmweRlRf4OLEVp1+b1HSj90glsc2Kw9l2nGSb0OazZUCO9bJ
1Nqg9QxAeP1g1yO7XKgTj7UkBCgLqvFzOJFBRvOl3QaxLZgZ/ytphPmty7FIEaVC
x0Mt6A9i9kvooIqdqblyithW6TBuF7vOgY1gzI8ll/r7awpI1/AOV3/XMiLsOx0+
wH1CCaZkOXCO9pGbfoIFdFhe8i8J//DFsgz0vg7CYRxNx2hYWtVoLnIPh9IMjj5Q
LS4INoru+VyTSI9pMjpfIAbtguZ8iicl/AsL47eya5VEDrPFgH5h5ztKdoQ4n89w
Vo7iOjNiEy+QX2+yn0Vcko4+jGL8Glum+4AFRVnGE/YRWN715umTay8bUPI+fD3g
g2MKFnvdSpXF814hwZo+Nlsbrm3a1OWIRNDm9/VK2s1LNOVOATd3G1A06cmC0P1G
1sS7dcdF2vqQ5MpX2ZYIyUOl7lRnlV7BRphYM9oIJrNsJVA=
=0TSB
-----END PGP MESSAGE-----

Prisma Schema Model
Prisma.io/docs/orm/prisma-schema/data-model/models
Each time you add to or change the prisma schema run these
To Generate the schema run...
  npx prisma generate
To run your migration and sync your schema with your database run ...
  npx prisma migrate dev --name init_whatever_name_you_want
To run the prisma studio that shows everything in your database run ...
  npx prisma studio
WIll be using Next.js server actions instead of api routes beause it is simplier and its a single monothythical application.
To seed into the database you must run ....
  tsc /db/seed.ts
Using Zod for runtime validations and validation schemas which is great for forms npm i zod
You can pick your models from the database section here when using Prisma
  authjs.dev/getting-started/adapters/prisma

  npm init jest@latest
npm notice run prostore@0.1.0 npx
npm notice run 'create-jest'

The following questions will help Jest to create a suitable configuration for your project

✔ Would you like to use Jest when running "test" script in "package.json"? … yes
✔ Would you like to use Typescript for the configuration file? … yes
✔ Choose the test environment that will be used for testing › node
✔ Do you want Jest to add coverage reports? … no
✔ Which provider should be used to instrument code for coverage? › v8
✔ Automatically clear mock calls, instances, contexts and results before every test? … yes

## To use resend live with customers
To email actual customers:
1. Add and verify your domain in the Resend dashboard.
2. Change .env to a verified sender, for example:SENDER_EMAIL=orders@yourdomain.com
3. Restart the Next.js development server.
4. Complete payment for a new order.
Until a domain is verified, test with your Resend account’s own email address. This restriction is documented in Resend’s Node.js sending guide.

Validation passed with ESLint and TypeScript. I did not send a real test email because that would create an external email/API event.


## Added on Features
X- Make a customer points discount feature allowing the customer to spend points on a discount that can be amounted from every purchase. For every 10 spent 1 dollar credit is given and every 100 dollars amounted one extra dollar is added. 
X- Make a option in the order's tab allowing them to return the item within the 30 days of the tracking saying it was delivered. When it was delivered the date will appear and a timer 30 days from that date will decreament saying they have that amount of days to return their order. Once the time is up it will no longer have a return tab. When they press to return the order they click on what item they are returning and answer why they want to return it. The subtotal will then be added to which will go back to their account. They will then be instructed to print out a tracking shipment sticker we provide for them free of charge and to place the order in the original packaging it came with minus no original peices or additional damage. The package itself should meet postal service standards. If it is sent back by the company or postal service, they will have to pay for shipping and handling out of their subtotal for an additional try if desired so. If the customer has reived their order and does not want a return make it possible for them to say a return is not needed so the return day counter can be taken away, this way they get their discount points faster.  
- Stylings and frames along with other skins such as minimal, dark minimal, light minimal, minimal classy, classy, dark classy, light classy, system minimal, system classy. Another name for classy could be elegant or luxorious.
X- On success payment page have a survey asking how they heard of us along with options and a text box for their feedback so they feel they are heard. And a tab for any questions, comments, or concerns they may have. This feedback is then seen in the admin control panel under users & orders. If they left any form of feedback the feedback tab on the order says yes under feedback column. Then only feedback for that order is found. In the user's tab under the feedback column if any feedback has ever been left their whole history of feedback can be seen under true or yes then it can be clicked on to view their feedback history. 
X- Contact us button consiting of a form linked to their user name allowing us to hear from them. They leave optiononally the reason they are leaving feedback which can be selected as Question, Complaint, Concern, Comment, Advertiser, or Technical Difficulty. A how well are we doing area with 5 clickable stars below its heading. Then Below that selection and review part is a text field allowing them up to a max of 350 characters explaining their contact reason. In the admin page under the user link will be a contact us feedback row that says contact feedback along with a number consisting of the amount of times they left contact us feedback. All history of contact feedback inquires will be viewable once the link is clicked called contact feedback that page will be viewable containing all contact us feedback. The contact us button will be found in the footer below 2026 Watch Me Sparkle & Shine All right reserved  
X- Create a ticket button if there was a support issue a ticket can be made for the problem and solved in real time. The user will be able to see what the current status is of their ticket and if it was viewed what time and date it was viewed. The admin can go to the user section and click the column that says ticket to see what ticket they have. The admin can then respond to the problem through a text area that has max. 500 characters. Admin can also click to say if the ticket was resolved, pending, or has no solution.  
- Make a support bot that can answer their questions with our most common questions tab. 
- Make a Most frequently asked questions tab addressing every question someone may have about the site or our service.  
X- Have a on sale feature addon to cross out the old price in red and put in the new price in grreen along with a nice badge that says sale. Its implemented on the admin panel when they go to products the sale button can be clicked next to the product where it has two inputs that pop out once sale button is clicked. Both inputs are the original price which is changeable and the new price which can be inputed with anything lower than the original price. If the new price is zero it just changes the original price. Once its ready to be submited the sale button can be clicked where it will then say sale, the old price and new price on the button.  
- A map of United States that indicates under what shipping service how long on average the postal service says it should take to get the parcel from the day the tracking number was made. 
X- Make a coupon discount feature at both checkout and in the user panel. Allowing them to use coupon codes that get made before they expire. Start every new customer off with 15% off every first order with a NEW_CUSTOMER code. After their first verified purchase that code is no longer accessable. However if they return the whole purchase within the return time they get the code back because it was not a verified purchase. In the admin panel admin can make these codes by clicking on the top next to users where it says codes. Once clicked the code page is accessible so admin can create new codes, delete codes, or view codes. When creating codes an expiration date, availbility date, percentage off, and the code name can be filled in to create the code. Once created users use them when checking out their order for that percentage discount.  
X- Make a referel program that gives customers 5 dollars off for every customer they refer that has a verified purchase where they buy at least one item. The new customer gets automatic 5 dollars off their first purchase in addition to NEW_CUSTOMER 15% off coupon code and also 5 discount points which total 5 dollars, worth over $50. Referring friend gets 5 dollars off and 5 additional customer discount points, worth 55 dollars.  
X- Make a way for users to see a history of items they viewed and how many times they have viewed it. If they pressed to see the product details slug that means that is one time they viewed it. For every additional time they press to see the product details slug page that counts as one more time they viewed the product. At the bottom of each product card should be a number saying they viewed this product that amount of times. In the product slug page it should say they viewed that product that amount of times in the card where stock and price are seen. If they have never seen it do not put anything up and leave it blank from saying they viewed a certain amount of times. For the admin the user can be clicked on from a column that says frequently visted products and the amount of products they have viewed all total. Once clicked on the number of items viewed it will go to a page that pagnates the listings 25 products at a time. The page will show the card of each product viewed in Accending order (biggest to smallest) along with the amount of times the product was viewed by them in the bottom center of that card. If the user does not want this feature make a way for them to turn off frequently viewed products in the settings tab found in user profile link. However we can still see with admin if we click on the user as to what items they click to see. Them clicking to not see the feature does not make the feature unviewable for admin.  
X- Make a way for the user to favorite or wishlist  the items they want. Any item they add to their wishlist can be done by pressing a heart from the right hand corrner seen within the product details slug page, or seen in the original product card. Make the option for them to place items from the cart into their wishlist. The wishlist then can be viewed by a link found from the dropdown menu of their first inital username letter near user profile. If the user does not want this feature make a way for them to turn off favorites list in the settings tab found in user profile. 
X - Advertise similar items purchased by them or seen in their favorites wishlist and itmes most frequently visited by displaying similar items in a long vertical box containig 10 items or more that rotate in a horizontal fashion similar to a carousel. However multiple items can be seen at once before it rotates to a new one being able to be seen. We show them the products by advertising the exact brand name of other products and/or the exact category name and/or top 3 - 5 frequently viewed products all placed in a random fashion. Items bought, frequently viewed items, or favorited products on the list can be included as well but at a lower ratio than newer products they have yet to see such as other products never clicked on or clicked on that are not in the top 5  viewed products. 
X- Advertise with us page. Shows information from chatgpt as to how much it will cost per month and where the banner will go along with their size dimensions. Other Advertising features to come  
X- Dashboard will show how many people are viewing what pages. For each ip address it should show whatpages were viewed at which time, and how many times those pages were visited for each session login as well as the date and time for each click. Then shows a chart to show each day, week, or month how many views the site got as a whole and the same thing for each page. It will also show from what page they came from while visiting that page. What was searched for in the search bar and how many times was it searched for. Also if there is an advertisment we want to see how many times each ip clicked on it and the date and time they clicked on it. If they favorite a item to their wish list we want to track the date and time it was favorited or unfavorited. Any orders purchased by the user we want the date and time, order amount, coupon codes used, and any discount loyalty points used to be seen in the advertiser's dashboard. We want all customer analytics saying how and where they clicked to be viewable in the advertiser dashboard. This will be viewable by the advertiser logging in and from within the admin dashboard under analytics next to codes too.
X- Make all listing on the ad dashboard pagnate 13 items per page. Make the pagnation look like prev [Page Input] next. Prev goes back 1 page. Next goes forward one page. And Input is a input box where you put the page number you want to directly go to. Give admin the ability to go to ad dashboard where the option to clear each section can be seen by the admin. Once clear is selected by the admin that section of the ad dashboard is cleared. On wishlist activity allow there to be the user associated with the favorited product to their wishlist. For referrers title it Visted Pages by Users and add in what user names visted these pages while still keeping the same information it already has.  
X-  I need to display in the ad dashboard the top users with the most reviews from greatest to smallest and call  it Top Users Reviewing. When you click on the user's name all of their reviews & the product they are reviewing will show on a page for their entire history of reviewing. Also display the top products from greatest to lowest reviews and call it Products with Most Reviews. If you click on a product it will go to a page where it will show all of the reviews that product has. I want to show the common pagnation style we have on that dashboard for every 10 product or users. 
X- Add feature for subscription using paypal and stripe. For each teir Have half circular buttons that change the price for each option you check. The options are 30 day, 1 week, 3 day, and 1 year. Have the payment options be  with stripe and paypal subscription options. Bronze: $2 = 3 days 1 Week = $3 $5/month 1 year = $50/year Silver: $4 = 3 Days $6/Week $15/Month $150/year Gold: $6 = 3 Days $10/Week $30/Month $300/Year Platninum: $6 = 3 days $15/Week $50/Month $500/Year Diamond: $10 = 3 Days $30/Week $100/Month $850/Year
X- In /advertise make it say Customer Analytics, Views and visitors on the Bronze tab. Make Silver tab say TOp pages, Visted pages by users, and search terms. Make gold , platnum & diamond say Recent Page vists by session, Recent clicks, wish list activity, & orders coupons and discount points. On the ad dashboard in /advertiser Make Visted Pages By Users pagnate the user names in groups of 10 users at a time. Pagnate those users in those pages with the same page stylings as all other page pagnation in the dashboard. 
X- Feature for the abilty to bann ip addresses or usernames/ emails which break the rules and are not welcome to the site for privacy or terms of service violations. 
X- Anonymous guest checkout. Where they do not have to create a account and have no need for an email or phone if they wish. Though at checkout the option can be given. 
X- Auto complete Suggestion terms while typing. 
- Add to the Search by sorting by color, popularity, style, Gender
- Do product comparision charts
- If a item is out of stock and they try to view or buy it in addition to it saying out of stock it should also say, 'email me when product is in stock'. Once the item is back in stock everyone that wanted emails get them sent to them notifying them the product is back in stock. 
- Have a email for them when prices decrease for items in their cart or whish list. 
X- Have an area in the top right for notifications that say newest updates on what is going on with their orders, products they are associated with that are now in stock, products they are associated with that have decreased in price, new coupon codes they may have, and any other news there is for a notification area. 
X - For each advertisng teir allow them to put up a banner no bigger than the recommended size. The banner or product gets put where ever the teir they paid for says to put it. Make an option to make banners smaller than the recommended size but not bigger. The upload should be in the advertiser dashboard and once everything they get in the teir is uploaded they cannot put any more up after that.  
X- Backup the DB
X- Use the watchmedbproductbackup file to add those tables and data to our existing database. There should be a time and date stamp for when these were uploaded into our database as well. The data is coming from a products catalog that was favorited with our store name.So anyfavorites were already favorited to seperate that listings from others. It will be time to add in the watchmedbproductbackup file to our database. This should immediatly show all products along with images and all other details about those products in the product slug. Its going to add more products to our database to show customers so they can buy. 
X- In the admin panel I want the cjdropshipping price to be next to the price. 
 - The advertiser dashboard where advertisers are uploading their banner, I want admin to have full control over what is being uploaded. How we will do this is instead of allowing them to immediatly upload it to the site. Make it into a form that goes directly to the admin. When the admin logs in they see in their admin panel next to analytics called banner approval. The exact image uploaded the stated size and the optional click through link will be below their user name / teir category (bronze, silver, etc...) Below the image, stated size, & optional click through url will be a button for admin that says approve and another button that says deny. If it is approved it will look the same as it does now for the advertiser when it gets uploaded in addition to being uploaded to the site positon. However if it is denied the admin will fill out a text area that states why it was denied and when the advertiser logs in they will see why they got denied and what they need to do. They will get another fresh form to fill out again upon denial so it can go to the admin for approval. 
 -I want to see in the next column the percentage of profit we are increaseing on the product.
X - In the ad dashboard for the diamond teir they get one product listing. I need there to be a way for them to submit their product of choice to the admin and allow that product to be seen the most out of all the products. This particular product package does have a product slug page when it is clicked on. This will be set by the advertiser in their dashboard near the other two banners that get set too. It will have the price to fill out. It will have a product detail text area where they give detail on the product and describe it. It will also have specifications to the product such as material its made of, weight, height, width, when the product was created, model number, style, gender, age group, texture, color, and condition. After they upload their image of choice for the product they will then be asked if they want a frame around their product listing so they can stand out more. If they say yes two frames will be given for them to choose. One frame is /public/images/framead2.svg the other frame is /public/images/frameAD1.svg They can then choose either frame or say they decline to choose a frame for their product listing. After that the admin will approve or deny the product listing however if they choose a frame it will be seen with the frame around it. Its going to be available  I want this particular 
item to be seen more often than our regular items as well. It will be avialable to buy on the site and anytime someone purchases the item they will be notified about the order in their advertiser dashboard under the orders tab. This orders tab is the same one we have in our admin panel. However we want to provide a api to them for their site so the order can go through automatically and smoothly to their site and be fulfilled on their site however the money remains in stripe or paypal and can be transfered from our stripe or paypal account once the order goes through, is delivered to them, and there is no need for a possible refund.
X- In the advertiser section of the dashboard for each teir we want them to be able to choose which product slug or product click through they want for a price depending on what teir they are in. So the diamond product slug is going to be $15 for diamond advertisers to add on products. We want them to say how many products they want to add on. If they say 3 that 3 x $15 = $45 They also get their choice as to what one they want to add on with, the product slug or the product url click through. Either way its $15 per product they want to add on with. This product add on I also want to be available for platinum too but for $20 per product. This product add on I also want to be available in all the other teirs such as gold, silver, & bronze but for $25 per product.  
X- For brand price inside the admin dashboard. The brand price will be a secondary section for the real price. We will ultimantly be able to click on what section price we want to be displayed for the real price by clicking at the top of the column on brand price or on price. For brand price it will be your guess on what the price is from looking at the pictures of each product, then scouring ebay or any where else that has products like that. Then you come up with a competive price tag to put in brand price column. What you will do is analyze each products photo then look at the original price, then look at the internet for products· like that to find the price tag for it and then make a markup value price decision based on the picture what the internet says it costs and how much the original cost was. All of these prices you come up with will be in the brand price column which will be located next to price and sale in the admin dashboard. I ultimantly will be able to click on the top of the column of either price or brand price and that will show the real price for each product depending on what column I choose.   
- After inputing their shipping information to checkout Have an advertising product bar that says would you like to add to your order. This will have between 10 & 15 items they are most likeyhly to add tot heir order with. If they say add to cart it automatically reflects in the order details page. 
- Register with google and bing to properly index the site. Also before going live make sure the current confguration uses the site not localhost. 
- When you are a user and click on orders page, there is a column that says reviewed. If they reviewed it already it says reviewed. If they never reviewed it says Never Reviewed. If it says Never Reviewed they can click on Never Reviewed to leave a rating instead of always having to go to the product slug to leave a review, that same review form is found in the orders page then. 
- Have a phone number for them to call for customer support, where I can answer all business calls and point them in the right direction depending on their question or concern. We do not want to hide from our customers.
- build me a shipping widget that is only available for admin on the slug pages. It will have a selection of every country they can ship to and the warhous being shipped from along with the product spec. Its going to also show the price and the day range.This is only exclusivly available for admin only.  
- i want to do dedicated image storage served through my own domain. How do I go about doing that

Worked for 16s

For your Watch Me Sparkle and Shine store, I recommend using Cloudflare R2 for dedicated image storage while keeping your existing Vercel hosting and Neon PostgreSQL database.

You won't need to move your website.
1. How everything would work
Your Website (Vercel)
        │
        ├── Neon Database
        │     ├── Product names
        │     ├── Prices
        │     ├── Descriptions
        │     └── Your image URLs
        │
        └── Cloudflare R2
              ├── Product images
              ├── Variant images
              ├── Banners
              └── Future uploads
Assuming your domain is watchmesparkleandshine.com, your images would look like this when inspected:
https://images.watchmesparkleandshine.com/products/12345.webp
Customers would no longer see CJ Dropshipping's image URLs.
2. How much would it cost?
Cloudflare R2 offers a generous monthly free tier.
Resource	Free allowance
Image storage	10 GB
Write operations	1 million
Read operations	10 million
Internet bandwidth	Free
Your 11,799 images would occupy approximately 2.36 GB if they average 200 KB after optimization.

Your estimated monthly R2 cost could be $0, depending on actual image sizes and traffic.

Cloudflare R2 pricing
3. What you need to set up
Step 1 — Create a Cloudflare account
Go to Cloudflare Dashboard and create a free account if you don't already have one.
Step 2 — Add your domain
Add your website's domain to Cloudflare if it isn't already there.

You can keep your existing domain registrar and Vercel hosting. If you change nameservers, make sure all existing website and email DNS records are preserved first.
Step 3 — Create an R2 storage bucket
In the Cloudflare dashboard:
1. Navigate to Storage & Databases.
2. Select R2 Object Storage.
3. Activate R2 if prompted.
4. Click Create bucket.
5. Use the following settings.
Setting	Value
Bucket name	watchme-product-images
Location	Automatic
Storage class	Standard
Step 4 — Connect your image subdomain
Inside your new bucket:
1. Open Settings.
2. Find Custom Domains.
3. Click Add.
4. Enter images.watchmesparkleandshine.com using your actual domain.
5. Confirm the connection.
The domain and R2 bucket must be in the same Cloudflare account.

Cloudflare custom domain instructions
Step 5 — Create API credentials
Under R2, select Manage API Tokens and create a token.
Setting	Value
Token name	watchme-image-manager
Permissions	Object Read & Write
Bucket access	watchme-product-images only
Save the generated credentials securely.

Cloudflare API token instructions
Step 6 — Add credentials to your project
Your existing prostore/.env file will need these additional variables.
R2_ACCOUNT_ID=
R2_ACCESS_KEY_ID=
R2_SECRET_ACCESS_KEY=
R2_BUCKET_NAME=watchme-product-images
R2_PUBLIC_URL=https://images.watchmesparkleandshine.com
These will also need to be added to your Vercel environment variables for server-side uploads in production.

Do not paste your secret access key into this chat or commit it to GitHub.
4. What I can handle for you
Once the storage account is configured, I can implement the rest directly in your existing project.
- [ ] Connect your Next.js application to Cloudflare R2.
- [ ] Back up all original image references.
- [ ] Download all 11,799 existing product images.
- [ ] Optimize images into WebP while preserving quality.
- [ ] Prevent duplicate image uploads.
- [ ] Upload images into your R2 bucket.
- [ ] Verify every uploaded image before replacing its URL.
- [ ] Update product galleries and variant images in Neon.
- [ ] Update your admin image upload system.
- [ ] Automatically transfer images during future CJ product imports.
- [ ] Generate a migration report listing any failed downloads.
- [ ] Preserve a rollback option.
Your products can continue displaying their existing images throughout the migration.
5. Recommended storage organization
watchme-product-images/
├── products/
│   ├── product-sku-001/
│   │   ├── main.webp
│   │   ├── gallery-01.webp
│   │   └── gallery-02.webp
│   └── product-sku-002/
├── variants/
├── banners/
├── advertisements/
└── categories/
Let's get started
I just need to know two things so I can guide you through the correct setup.
- Where did you purchase your domain? GoDaddy, Namecheap, Cloudflare, Vercel, or somewhere else?
- Do you already have a Cloudflare account?
I'll tailor the instructions to your existing setup so we can get this working without disrupting your live website.


- (standard in the UK, EU, and Australia) or add it at checkout (standard in the US and Canada).
Never collect foreign VAT or GST at checkout unless you are legally registered to remit it to that country’s tax authority.

Checkout Tax Rates & Rules by Country


Country	Standard Tax Rate	When to Add at Checkout	Display & Calculation Rules
United Kingdom	20% VAT (5% reduced / 0% on select goods like children's clothes)	Orders ≤ £135 shipped from outside the UK (mandatory from your first £1 sale once registered). For orders > £135, do not charge UK VAT at checkout—it is collected at customs.	Tax-inclusive pricing: UK shoppers expect product prices to already include the 20% VAT, with the VAT amount broken out as a line item at checkout. Apply VAT to shipping too.
Spain	21% IVA (VAT) (10% / 4% reduced)	Orders ≤ €150 under the EU Import One-Stop Shop (IOSS) from your first €1 sale. For orders > €150, VAT and customs duties are collected upon import unless you ship Delivered Duty Paid (DDP).	Tax-inclusive pricing: Show prices inclusive of 21% VAT. VAT is calculated on goods + shipping + any customs duties/fees.
Italy	22% IVA (VAT) (10% / 5% / 4% reduced)	Orders ≤ €150 under IOSS from your first €1 sale. Orders > €150 are taxed at the border unless shipped DDP.	Tax-inclusive pricing: Show prices inclusive of 22% VAT. Calculate VAT on goods + shipping.
France	20% TVA (VAT) (10% / 5.5% / 2.1% reduced)	Orders ≤ €150 under IOSS from your first €1 sale. Orders > €150 are taxed at the border unless shipped DDP.	Tax-inclusive pricing: Show prices inclusive of 20% VAT. Calculate VAT on goods + shipping.
Germany	19% MwSt (VAT) (7% reduced)	Orders ≤ €150 under IOSS from your first €1 sale. Orders > €150 are taxed at the border unless shipped DDP.	Tax-inclusive pricing: Show prices inclusive of 19% VAT. Calculate VAT on goods + shipping.
Canada	5% to 15% (varies by province)	Only after crossing C$30,000 in Canadian sales over four consecutive quarters (or earlier if you voluntarily register).	Tax-exclusive pricing: Added at checkout based on the buyer's province:
• 5% GST: AB, NT, NU, YT
• 11% (5% GST + 6% PST): SK
• 12% (5% GST + 7% PST): BC, MB
• 13% HST: ON
• 14% HST: NS
• 14.975% (5% GST + 9.975% QST): QC
• 15% HST: NB, NL, PE
Australia	10% GST (0% on GST-free goods like basic food)	Orders ≤ A$1,000 once your Australian turnover hits A$75,000 in a 12-month period. For orders > A$1,000, do not collect GST at checkout—Australian customs collects it at the border.	Tax-inclusive pricing: Display prices inclusive of 10% GST (or clearly show the GST addition). Apply 10% GST to goods + shipping.
United States	0% to ~10.75% (state + local rates)	California: Immediately from your first sale (since you are based in CA).
Other states: Only after crossing that state's economic nexus threshold (typically $100,000 in annual sales).	Tax-exclusive pricing: Added at checkout based on the customer's exact ZIP code (destination-based), except in California where district/local rules apply to your base rate.


Optional DDP Duty & Tariff Additions at Checkout

If you want to prevent customers from paying surprise carrier brokerage fees at their door—especially on orders over the UK/EU/Australia limits or into Canada before you register—you can add a "Duties & Import Taxes" line item at checkout (using a Delivered Duty Paid / landed-cost tool):
• Customs Duties: Calculated by your product's HS (Harmonized System) code and country of origin (e.g., China vs. US), typically ranging from 0% to 17%+ depending on the item category.
• EU Low-Value Customs Fee: For EU parcels valued at €150 or less, factor in the EU's €3 per-item customs duty alongside VAT.
• U.S. Inbound Tariffs: If your supplier ships directly from overseas (such as China) to U.S. customers, factor in applicable U.S. import tariffs (such as Section 122 / Section 301 tariffs) into your product pricing or checkout fees so parcels aren't held at U.S. customs.

6. Marketing emails later
Resend also has a feature called Broadcasts that you can use for marketing campaigns.

Eventually, we can integrate the following into your store.
- Newsletter signup
- Marketing consent during checkout
- New product announcements
- Discount codes
- Holiday promotions
- Subscriber management
- Unsubscribe functionality
You can manage campaigns directly through Resend's dashboard or integrate them into your store's admin dashboard.
My recommendation
Let's get your domain verified first, then implement password recovery, followed by marketing functionality.

Where is your domain currently registered and where do you manage its DNS? For example, Cloudflare, GoDaddy, Namecheap, or another provider?

And is your actual domain watchmesparkleandshine.com?

Once I know those two things, I can walk you through the exact DNS setup for your provider.


