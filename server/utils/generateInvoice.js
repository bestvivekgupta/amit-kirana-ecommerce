import puppeteer from "puppeteer";


const generateInvoice = async(order)=>{


const browser = await puppeteer.launch({
headless:"new"
});


const page = await browser.newPage();



const html = `

<html>

<body style="font-family:Arial;padding:30px">


<h1 style="text-align:center">
Amit Kirana
</h1>

<p>
Order ID: ${order._id}
</p>


<hr/>


<h3>
Customer Details
</h3>

<p>
Name: ${order.customer.name}
</p>

<p>
Mobile: ${order.customer.mobile}
</p>


<h3>
Products
</h3>


<table 
border="1"
width="100%"
cellpadding="10"
>


<tr>

<th>
Product
</th>

<th>
Qty
</th>

<th>
Price
</th>

</tr>



${
order.products.map(item=>`

<tr>

<td>
${item.name}
</td>


<td>
${item.quantity}
</td>


<td>
₹${item.price}
</td>


</tr>


`).join("")
}



</table>


<h2>
Total: ₹${order.totalAmount}
</h2>



<p style="text-align:center">
Thank You For Shopping
</p>


</body>

</html>


`;



await page.setContent(html);



const pdf = await page.pdf({

format:"A4",

printBackground:true

});



await browser.close();



return pdf;


};


export default generateInvoice;