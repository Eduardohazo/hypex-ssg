Information needed to create order:

Contact
- name
- phone
- email

Shipping
- adress (street and number)
- postal code
- city
- country

Pyment Method
- Paypal
- Stripe

Guide for creating a new page/component 
SSG
1. Create a layout js file and custom the code for the page
2. import it from buil.js
3. add on build js inside function buildStaticPages() the next info:  fs.writeFileSync(path.join(distDir, "your-page.html"), layoutPage());
4. add the script on base.json: "nameScript": { "src": "./assets/src/scripts/nameScript.js" },
5. add a switch case about the page/component title on base.js
6. add a json file inside content dir about the page/component title
DIST
7. Create a script exclusively for the page inside dist/src/scripts
8. Craete a component.js file
9. Create the store file

<!-- TODO: -->
- Fix or complete order props on backend []
- Implement payments []
- Send email after payjment case implementation []
- Create thankyou page []
- Migrate json DB to Mongo DB []
- Re ordering all css styles using BEM methodology []





