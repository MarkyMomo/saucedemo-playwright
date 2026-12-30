import {test,expect} from '@playwright/test'

const BASE_URL = 'https://jsonplaceholder.typicode.com';

test('Get a single post',async({request})=>{
    const response = await request.get(`${BASE_URL}/posts/1`);
    
    expect(response.status()).toBe(200);
    
    const body = await response.json();
    expect(body.id).toBe(1);

    console.log(await response.text());
});

test('Create a post', async({request})=>{
    const response = await request.post(`${BASE_URL}/posts`,{
        data:{title:'my test post', body:'hello', userId:1},
    })
    console.log(await response.text());
});

