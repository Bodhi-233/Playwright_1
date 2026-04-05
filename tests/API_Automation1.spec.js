const{test,expect,request}=require('@playwright/test');
const{APIUtils}=require('./utils/APIUtils');
const LoginPayLoad= {userEmail:"bodhisattva1bera@gmail.com",userPassword:"Bodhi@2003"};
const orderPayLoad=[{country: "Cuba", productOrderedId: "6960eac0c941646b7a8b3e68"}];
let response;


test.beforeAll( async()=>
{
    const apiContext= await request.newContext();
    const apiutils=new APIUtils(apiContext,LoginPayLoad);
    response=await apiutils.creatOrder(orderPayLoad);
    
     //order API

     
     

    });

test.beforeEach( ()=>
{

});
 

test('Place the order', async ({ page }) => {

   

    page.addInitScript(value=>{
        window.localStorage.setItem('token',value);
    },response.token);
   //js file- Login js, DashboardPage
  //const email = "";
//const productName = 'ZARA COAT 3';
   
   await page.goto("https://rahulshettyacademy.com/client");
   
  //const products = page.locator(".card-body");
//    await page.locator("#userEmail").fill(email);
//    await page.locator("#userPassword").fill("Iamking@000");
//    await page.locator("[value='Login']").click();
  // await page.waitForLoadState('networkidle');
   //await page.locator(".card-body b").first().waitFor();
//    const titles = await page.locator(".card-body b").allTextContents();
//    console.log(titles); 
//    const count = await products.count();
//    for (let i = 0; i < count; ++i) {
//       if (await products.nth(i).locator("b").textContent() === productName) {
//          //add to cart
//          await products.nth(i).locator("text= Add To Cart").click();
//          break;
//       }
//    }
 
//    await page.locator("[routerlink*='cart 1']").click();
//    //await page.pause();
 
//    await page.locator("div li").first().waitFor();
//    const bool = await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
//    expect(bool).toBeTruthy();
//    await page.locator("text=Checkout").click();
 
//   await page.getByPlaceholder('Select Country').pressSequentially("ind", { delay: 150 }) 
//    const dropdown = page.locator(".ta-results");
//    await dropdown.waitFor();
//    const optionsCount = await dropdown.locator("button").count();
//    for (let i = 0; i < optionsCount; ++i) {
//       const text = await dropdown.locator("button").nth(i).textContent();
//       if (text === " India") {
//          await dropdown.locator("button").nth(i).click();
//          break;
//       }
//    }
 
//    expect(page.locator(".user__name [type='text']").first()).toHaveText(email);
//    await page.locator(".action__submit").click();
//    await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
//    const orderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
//    console.log(orderId);
 
   await page.locator("button[routerlink*='myorders']").click();
   //await page.locator("tbody").waitFor();
   const rows = await page.locator("tbody tr");
 
 
   for (let i = 0; i < await rows.count(); ++i) {
      const rowOrderId = await rows.nth(i).locator("th").textContent();
      if (response.orderID.includes(rowOrderId)) {
         await rows.nth(i).locator("button").first().click();
         break;
      }
   }
   const orderIdDetails = await page.locator(".col-text").textContent();
   expect(response.orderID.includes(orderIdDetails)).toBeTruthy();
 
});
 
 
 
    

    




