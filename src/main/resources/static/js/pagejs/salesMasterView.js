var poid="";
var pStatus="";
var userrole=localStorage.getItem('role');


$(document).ready(function () {
	
	
	poid=getUrlParameter("SoId");
	//alert("poid"+poid);
	
  var optionsData = "";
   $.ajax({
		    type: 'GET',
		    url: server_url + 'sales/getById/'+poid,
		    enctype: 'multipart/form-data',
		    headers: authHeader,
		    processData: false,
		    contentType: false,
		    data: null,
		    success: function (response) {
		      console.log("Customer",response);
		      
		      
		      $("#Customer").val(response.payload.customer);
		//	  $("#Shipto").val(response.payload.location);
			  
		      $("#salesDate").val(response.payload.soDate);
		      $("#soNo").val(response.payload.soNo);
		      $("#subTotal").val(response.payload.subTotal);
		      $("#Discount").val(response.payload.discount);
		      $("#Total").val(response.payload.totAmount);
		      $("#Remark").val(response.payload.remark);
			  $("#Terms").val(response.payload.terms);
			  
			  
			  pStatus=response.payload.status;
			  console.log("pStatus",pStatus);
			  
			  console.log("user role ", localStorage.getItem('role'));

			  
			  if((pStatus=="SendForApproval")&&(userrole=="AP"))
			  {
				console.log("pStatus in iff");
				$("#poApproveBtn").show();
			  }else
			  {
				$("#poApproveBtn").hide();
			  }
			  
			  
			  
			  if(pStatus=="Draft")
			  {
				$("#poSendApprove").show();
			  }
			  else
			  {
				$("#poSendApprove").hide();
			  }
			  
			  
			  
		      for ( i = 0; i < response.payload.salesProductList.length; ++i ) {
				
				
				 var newRow = $("<tr>");
				 var amt=response.payload.salesProductList[i].amount;
				 var finishedgood=response.payload.salesProductList[i].finishedgood;
				 var rate=response.payload.salesProductList[i].rate;
				// var cat=response.payload.purchaseProductList[i].category;
				 var qty=response.payload.salesProductList[i].qty;
				 var isdelete=response.payload.salesProductList[i].isdeleted;
				 var recid=response.payload.salesProductList[i].id;
				 
				 if(isdelete=="N")
				 {
				 
				 
      var cols = "";

      // Table columns
    
      
      
    //  cols += `<td>  <label class="form-label" >` + cat +        `</label>  </td>`;
      cols += `<td>  <label class="form-label" >` + finishedgood +        `</label>  </td>`;
      cols += `<td>  <label class="form-label" >` + qty +        `</label>  </td>`;
      cols += `<td>  <label class="form-label" >` + rate +        `</label>  </td>`;
      cols += `<td>  <label class="form-label" >` + amt +        `</label>  </td>`;
     
    
      // Insert the columns inside a row
      newRow.append(cols);

      // Insert the row inside a table
      $("#tableBody").append(newRow);
				}
				
		    	 // $('#Vendor').append(`<option value="${response.payload[i].vendorID}">${response.payload[i].vendorFirstName}</option>`);
		      }
		    },
		    error: function (error) {
		      console.log(error);
		      ajaxerrormsg(error);
		    }
		  })
  
    });
