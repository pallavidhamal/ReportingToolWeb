$(document).ready(function () {
	
	  var local = getUrlParameter("id");
	  
	  	
//	getProductCategory();
	
	 $.ajax({
		    type: 'GET',
		    url: server_url + `categoryProduct/getByID/${local}`,
		    enctype: 'multipart/form-data',
		    headers: authHeader,
		    processData: false,
		    contentType: false,
		    data: null,
		    success: function (response) {
		    	
		    console.log("I am in edit Expense Category")
		    console.log("response", response);
		    console.log("idd--", response.payload.id);
		    		    console.log("cat idd--", response.payload.categoryId);

		   	     
		     			$('#productCategory').val(response.payload.categoryId);
						$('#productNorm').val(response.payload.norm);
						 $('#productPrice').val(response.payload.price);
						$('#productUom').val(response.payload.uom);
					   $('#produtDesc').val(response.payload.pdesc);
					  $('#productName').val(response.payload.name);
		     		  $('#produtHsn').val(response.payload.hsn);
					  $('#gstPer').val(response.payload.gst);
		     
		      getProductCategory(response.payload.categoryId);
		     
		    },
		    error: function (error) {
		      console.log(error);
		      ajaxerrormsg(error);
		    }
		  })
		  
		  
		//EDIT API CALLING
		  
	 	$("#editProduct").on("click", function(e){
			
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
						var edit_form_data={
							"categoryid": $('#productCategory').val(),
							"norm": $('#productNorm').val(),
							"price": $('#productPrice').val(),
							"uom": $('#productUom').val(),
							"pdesc": $('#produtDesc').val(),
							"name": $('#productName').val(),
							"hsn": $('productHsn').val(),
							"gst":$('gstPer').val(),
							"id":local

							
							
						}
					//	$.p({
							$.ajax({
								type :'PUT',
							url: server_url + `categoryProduct/update`,
						 	contentType: "application/json",
						 	headers: authHeader,
							data : JSON.stringify(edit_form_data),
							success : function(response) {
								console.log("edit", response);
								if(response.status == "OK") {
									//location.reload(true);
							    	 $( "#success_block").empty();
									 $( "#success_block").show();
									 $( "#success_block").append('Form Submitted successfully !');
									 setTimeout(function(){ $( "#success_block").hide(); }, 3000);
								 setTimeout(function(){ window.location.href = contextPath + `productMaster`;}, 1000);
										
								}
							},
					        error: function (error) {
						 		console.log(error);
					    	ajaxerrormsg(error);
						}
					});
		}
	})
	
	
})



 function getProductCategory(selectId) {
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
          /*$(".productCategory").append(
            `<option value="${response.payload[i].id}">${response.payload[i].name}</option>`
            */
            if(selectId==response.payload[i].id)
			{
			$(".productCategory").append(
            `<option selected value="${response.payload[i].id}">${response.payload[i].name}</option>`
          );
          }
			else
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