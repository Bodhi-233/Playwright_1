class APIUtils
{
     constructor(apiContext,LoginPayLoad){
        this.apiContext=apiContext;
        this.LoginPayLoad=LoginPayLoad;
     }

    async getToken(){

        const LoginResponse= await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
            {
                data:this.LoginPayLoad
            })
         //expect(LoginResponse.ok()).toBeTruthy();
         const LoginResponsejson=await LoginResponse.json();
         const token=LoginResponsejson.token;
         console.log(token);
         return token;
    }

    async creatOrder(orderPayLoad){
        let response={};
        response.token=await this.getToken();
        const orderResponse=await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
            {
                 data:orderPayLoad,
                 headers:
                 {
                    'Authorization': response.token,
                    'Content-Type': 'application/json'
                 },
            })
    
           const orderResponse_json= await orderResponse.json();
           console.log(orderResponse_json);
           const orderID= orderResponse_json.orders[0];
           response.orderID=orderID;
           return response;
    }
}
export { APIUtils };