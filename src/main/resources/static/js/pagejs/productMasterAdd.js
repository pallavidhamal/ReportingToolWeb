$(document).ready(function () {
	  
	  //Add GST
	  
	  getProductCategory();
	  
	  
	 $("#addCategoryProduct").on("submit", function(e){
		 
		e.preventDefault();
					
	   if (NotAllowedNullVal($("#productCategory"), "Product Category", "#error_block"))					
		if (NotAllowedNullVal($("#productName"), "Product Name ", "#error_block"))
		  if (NotAllowedNullVal($("#productUom"), "UOM ", "#error_block"))
			if (NotAllowedNullVal($("#productPrice"), "Selling Price", "#error_block"))
			if (numVal("#productPrice", "Selling Price"))
			
			if (NotAllowedNullVal($("#productHsn"), "Product HSN", "#error_block"))
			if (NotAllowedNullVal($("#gstPer"), "GST Percent", "#error_block"))
			if (numVal("#gstPer", "GST Percent"))
			  if (NotAllowedNullVal($("#productNorm"), "Norm ", "#error_block"))
			  if (numVal("#productNorm", "Norm"))
				{	
						var add_form_data={
							"categoryid": $('#productCategory').val(),
							"norm": $('#productNorm').val(),
							"price": $('#productPrice').val(),
							"uom": $('#productUom').val(),
							"pdesc": $('#produtDesc').val(),
							"name": $('#productName').val(),
							"hsn": $('productHsn').val(),
							"gst":$('gstPer').val()
							
						}
							
						$.post({
							url: server_url + `categoryProduct/add`,
						 	contentType: "application/json",
						 	headers: authHeader,
							data : JSON.stringify(add_form_data),
							success : function(response) {
								console.log("i am in success");
								
								console.log("response" +response);
								
								if(response.status == "OK") {
									//location.reload(true);
							    	 $( "#success_block").empty();
									 $( "#success_block").show();
									 $( "#success_block").append('Form Submitted successfully !');
									 
									 
									  window.location.href = contextPath+"productMaster";
									 
									/* setTimeout(function(){ $( "#success_block").hide(); }, 3000);
								 setTimeout(function(){ window.location.href = contextPath+ `/expenseCategoryMaster`;}, 1000);*/
									
								}
							},
					        error: function (error) {
						 		console.log(error);
					    	ajaxerrormsg(error); 
						}
					});		
					
				} //validation if	
	})
	
})



 function getProductCategory() {
	
    //service get api
    $.ajax({
      type: "GET",
      url: server_url + `category/get`,
      enctype: "multipart/form-data",
      headers: authHeader,
      processData: false,
      contentType: false,
      data: null,
      success: function (response) {

        for (i = 0; i < response.payload.length; ++i) {
			
          $(".productCategory").append(`<option value="${response.payload[i].id}">${response.payload[i].name}</option>`);
          
          
        //  optionsData =   optionsData + `<option value="${response.payload[i].id}">	${response.payload[i].name}</option>`;
          // console.log("serviceName optionsData", optionsData);
        }
        
        
        

        //console.log("service dropdown");
        //  console.log("re", response);
      },
      error: function (error) {
        console.log(error);
        ajaxerrormsg(error);
      },
    });
  }
