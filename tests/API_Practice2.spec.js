const { test, expect } = require('@playwright/test');

const BASE_URL='https://eventhub.rahulshettyacademy.com';
const API_URL='https://api.eventhub.rahulshettyacademy.com/api';

const yahoo_user={email:'Bodhisattva1@yahoo.com', password:'Test123@'};
const Gmail_user={email:'Bodhisattva1bera@gmail.com', password:'Test123@'};

async function loginas(page,user){
    await page.goto(`${BASE_URL}/login`);
    await page.getByLabel('Email').fill(user.email);
    await page.getByLabel('Password').fill(user.password);
    await page.locator('#login-btn').click();
    await expect(page.getByRole('link', { name: 'Browse Events →' })).toBeVisible();
}

test('Practice2',async({page,request})=>{

    const loginres=await request.post(`${API_URL}/auth/login`,{
       data:{email:yahoo_user.email,password:yahoo_user.password},
    });
    expect(loginres.ok()).toBeTruthy();
    const{token}=await loginres.json();


    await request.get(`${API_URL}/events`)
});