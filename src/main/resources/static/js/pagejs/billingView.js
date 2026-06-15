$(document).ready(function () {
	
	
	var poid=getUrlParameter("PoId");
	//alert("poid"+poid);
	
  var optionsData = "";
   $.ajax({
		    type: 'GET',
		    url: server_url + 'billing/getById/'+poid,
		    enctype: 'multipart/form-data',
		    headers: authHeader,
		    processData: false,
		    contentType: false,
		    data: null,
		    success: function (response) {
		      console.log("billing",response);
		      
		      $("#billNo").val(response.payload.number);
		      $("#datePicker").val(response.payload.date);
		      $("#customer").val(response.payload.customer);
		      $("#billtype").val(response.payload.billtype);
		      $("#placeOfSupply").val(response.payload.placeOfSupply);
		    
		      $("#customerEmail").val(response.payload.customeremail);
		      $("#custContact").val(response.payload.customercontact);
		      $("#billingAdd").val(response.payload.address);
		      
		      $("#subTotal").val(response.payload.subtotal);
		      $("#igstfv").val(response.payload.igstvalue);
		      $("#cgstfv").val(response.payload.cgstvalue);
		      $("#sgstfv").val(response.payload.sgstvalue);
		      $("#finaltotal").val(response.payload.total);
		      
		      
		      $("#invoiceMsg").val(response.payload.remark);
		      $("#terms").val(response.payload.terms);
		      
		      
		      
		      
		     for ( i = 0; i < response.payload.billingProductIncomingDtos.length; ++i ) {
				
				
				 var newRow = $("<tr>");
				 				 
				 var availableqty=response.payload.billingProductIncomingDtos[i].availableqty;
				 var unitprice=response.payload.billingProductIncomingDtos[i].unitprice;
				 var fgid=response.payload.billingProductIncomingDtos[i].fgid;
				 var fgname=response.payload.billingProductIncomingDtos[i].fg;
				 var discounttype=response.payload.billingProductIncomingDtos[i].discounttype;
				 var discount=response.payload.billingProductIncomingDtos[i].discount;
				 
				 var price=response.payload.billingProductIncomingDtos[i].price;
				 var priceafterdiscount=response.payload.billingProductIncomingDtos[i].priceafterdiscount;
				 var quantity=response.payload.billingProductIncomingDtos[i].quantity;
				 var sellingprice=response.payload.billingProductIncomingDtos[i].sellingprice;
				 var totalprice=response.payload.billingProductIncomingDtos[i].totalprice;

				 
				 var gstval=response.payload.billingProductIncomingDtos[i].gstval;
				 var gstpr=response.payload.billingProductIncomingDtos[i].gstpr;
				 
				 
				 if(unitprice==undefined)				 unitprice="";
				 if(discount==undefined)				discount="";
				 
      			var cols = "";

    
      
      
      cols += `<td>  <label class="form-label" >` + fgname  +` </label>  </td>`;
      cols += `<td>  <label class="form-label" >` + unitprice +        `</label>  </td>`;
      cols += `<td>  <label class="form-label" >` + quantity +        `</label>  </td>`;
      
      cols += `<td>  <label class="form-label" >` + price   + `</label>  </td>`;
      cols += `<td>  <label class="form-label" >` + discounttype +        `</label>  </td>`;
      
      cols += `<td>  <label class="form-label" >` + discount +        `</label>  </td>`;
	  
      cols += `<td>  <label class="form-label" >` + priceafterdiscount +        `</label>  </td>`;
	  
	  cols += `<td>  <label class="form-label" >` +  +        `</label>  </td>`;

      cols += `<td>  <label class="form-label" >` + totalprice +        `</label>  </td>`;
     
    
      // Insert the columns inside a row
      newRow.append(cols);

      // Insert the row inside a table
     		 $("#tableBody").append(newRow);
				
				
		    	 // $('#Vendor').append(`<option value="${response.payload[i].vendorID}">${response.payload[i].vendorFirstName}</option>`);
		      }
		    },
		    error: function (error) {
		      ajaxerrormsg(error);
		    }
		  })
  });
  //-------------------------------------------
