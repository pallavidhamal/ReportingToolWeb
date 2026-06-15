$(document).ready(function () {

// Get All Payment Method List API call	
$.ajax({
	type: 'GET',
	url: server_url + `paymentMethod/getAllPaymentMethodList`,
	enctype: 'multipart/form-data',
	headers: authHeader,
	processData: false,
	contentType: false,
	data: null,
	success: function (response) {
		 for ( i = 0; i < response.payload.length; ++i ) {
              $('#customerPaymentMethod').append(`
                 <option value="${response.payload[i].paymentMethodID}">${response.payload[i].paymentMethodName}</option>`   
              );
         }
	},	                                       	    
	error: function (error) {
		console.log(error);
		if (error.responseJSON != undefined) {
	        console.log("error");
		} 
		else {
		    console.log("error");
		}
	}
});	                         
	
    //Add Customer
    
     function sameData(message, errDiv){  //innerUse
   //	console.log(val.val());
        
            $(errDiv).empty();
            $(errDiv).show();
            $(errDiv).append(message);
           setTimeout(function(){  $(errDiv).hide(); }, 3000);
            return false;
        
   }                           
    
             $.ajax({
                                   type: 'GET',
                                   url: server_url + `currencyMaster/getAllCurrencyLists`,
                                   enctype: 'multipart/form-data',
                                   headers: authHeader,
                                   processData: false,
                                   contentType: false,
                                   data: null,
                                   success: function (response) {
                                   for ( i = 0; i < response.payload.length; ++i ) {
                                                    $('#customerCurrency').append(`
                                                       <option value="${response.payload[i].currencyID}">${response.payload[i].currencyName}</option>
         `   
                                                            );
                                                       }
                                   
                                
                   
                                       console.log("I am in currency dropdown")
                                       
                                  
                                      
                                    
                                   },	                                       	    
                                    error: function (error) {
                                      console.log(error);
                                      if (error.responseJSON != undefined) {
                                    console.log("error");
                                     } else {
                                         console.log("error");
                                     }
                                   }
                                 })
   //for address checked
			 	function setShippingAddress(){
			  if ($("#Addcheckbox").is(":checked")) {
			   $('#customerShippState').val($('#customerBillState').val());
			    $('#customerShippCity').val($('#customerBillCity').val());
			    $('#customerShippCountry').val($('#customerBillCountry').val());
			    $('#customerShippPin').val($('#customerBillPin').val());
 				$('#customerFullShippAdd').val($('#customerFullBillAdd').val());
			
			    $('#customerShippState').attr('disabled', 'disabled');
				$('#customerShippCity').attr('disabled', 'disabled');
				$('#customerShippCountry').attr('disabled', 'disabled');
				$('#customerShippPin').attr('disabled', 'disabled');
				$('#customerFullShippAdd').attr('disabled', 'disabled');
			  } else {
			    $('#customerShippState').removeAttr('disabled');
			    $('#customerShippCity').removeAttr('disabled');
			    $('#customerShippCountry').removeAttr('disabled');
			    $('#customerShippPin').removeAttr('disabled');
			    $('#customerFullShippAdd').removeAttr('disabled');
			  }
			}
			
			$('#Addcheckbox').click(function(){
			  setShippingAddress();
			})
			                                
                                 
         
        $("#addCustomer").on("submit", function(e){ 
	
			if($("#customerEmailId").val() !== "") {
				validateEmail($("#customerEmailId").val(), "Email Id", "#error_block")
			}
			if($("#customerPhone").val() !== "") {
				phoneValidation($("#customerPhone").val(), "Phone", "#error_block")
			}
			
		   console.table("Check Value :---",$("#gstRegistrationType").val());
		// alert("hhuiii");
           e.preventDefault();
               if(NotAllowedNullVal($("#customerFirstName"), "First Name", "#error_block"))
               if(NotAllowedNullVal($("#customerLastName"), "Last Name", "#error_block"))
               if(NotAllowedNullVal($("#customerCompanyName"), "Company Name", "#error_block"))
			   if(NotAllowedNullVal($("#customerPaymentMethod"), "Customer Payment Method", "#error_block"))
			   if(NotAllowedNullVal($("#customerCurrency"), "Customer Currency", "#error_block"))
 /*            if(NotAllowedNullVal($("#customerEmailId"), "Email Id", "#error_block")) */
			   
/*             if(NotAllowedNullVal($("#customerGstRegNo"), "GST Registration no", "#error_block")) 
               if(NotAllowedNullVal($("#customerPanNo"), "Pan no", "#error_block")) */
                   {
                           console.log("I am at add form data")
                           var add_form_data={
                            "title": $('#customerTitle').val(),
                            "firstName": $('#customerFirstName').val(),
                            "lastName": $('#customerLastName').val(),
                            "companyName": $('#customerCompanyName').val(),
                            "emailId": $('#customerEmailId').val() !== "" ? $('#customerEmailId').val() : null,
                            "mobileNumber": $('#customerPhone').val() !== "" ? $('#customerPhone').val() : null,
                            "fax": $('#customerFax').val() !== "" ? $('#customerFax').val() : null,
                            "website": $('#customerWebsite').val() !== "" ? $('#customerWebsite').val() : null,
                            "billingAddress": $('#customerFullBillAdd').val() !== "" ? $('#customerFullBillAdd').val() : null,
                            "billingCity": $('#customerBillCity').val() !== "" ? $('#customerBillCity').val() : null,
                            "billingState": $('#customerBillState').val() !== "" ? $('#customerBillState').val() : null,
                            "billingCountry": $('#customerBillCountry').val() !== "" ? $('#customerBillCountry').val() : null,
                            "billingPinCode": $('#customerBillPin').val() !== "" ? $('#customerBillPin').val() : null,
                            "shippingAddress": $('#customerFullShippAdd').val() !== "" ? $('#customerFullShippAdd').val() : null,
                            "shippingCity": $('#customerShippCity').val() !== "" ? $('#customerShippCity').val() : null,
                            "shippingState": $('#customerShippState').val() !== "" ? $('#customerShippCity').val() : null,
                            "shippingCountry": $('#customerShippCountry').val() !== "" ? $('#customerShippCountry').val() : null,
                            "shippingPinCode": $('#customerShippPin').val() !== "" ? $('#customerShippPin').val() : null,
                            "gstRegistrationNo": $('#gstRegistrationType').val() !== "" ? $('#gstRegistrationType').val() : null,
                            "gstin": $('#customerGstIN').val() != "" ? $('#customerGstIN').val() : null,
                            "taxRegistrationNo": $('#customerTaxRegNo').val() !== "" ? $('#customerTaxRegNo').val() : null,
                            "cstRegistrationNo": $('#customerCstRegNo').val() !== "" ? $('#customerCstRegNo').val() : null,
                            "panNo": $('#customerPanNo').val() != "" ? $('#customerPanNo').val() : null,
                            "prefPaymentMethod": $('#customerPaymentMethod').val(),
                            "prefDelieveryMethod": $('#customerDeliveryMethod').val() !== "" ? $('#customerDeliveryMethod').val() : null,
                            "paymentTerms": $('#customerTerms').val() !== "" ? $('#customerTerms').val() : null,
                            "currencyName": $('#customerCurrency').val(),
                            "openingBalance": $('#customerOpeningBal').val(),
                            "paymentDate": $('#customerAsOf').val() !== "" ? $('#customerAsOf').val() : null,
                            "paysWith": $('#customerPayWith').val() !== "" ? $('#customerPayWith').val() : null,
                               
                           
                           }
                            
                            console.log(add_form_data);
                               
                           $.post({
                               url: server_url + `customerMaster/addCustomerInfoDetails`,
                               contentType: "application/json",
                               headers: authHeader,
                               data : JSON.stringify(add_form_data),
                               success : function(response) {
                                   console.log("i am in success");
                                   
                                   if(response.status == "OK") {
                                       //location.reload(true);
                                      

										// SUBMIT MESSAGE
								    	 $( "#success_block").empty();
										 $( "#success_block").show();
										 $( "#success_block").append('Form Submitted successfully !');
										 setTimeout(function(){ $( "#success_block").hide(); }, 3000);
									 setTimeout(function(){ window.location.href =contextPath+ `/customerMaster`;}, 1000);
                                   }
                               },
                               error: function (error) {
                                   console.log(error);
                               if( error.responseJSON != undefined){
                               
                               
                               
                                 if(error.responseJSON.status == "DUPLICATE_ENTITY"){ //
										var message=error.responseJSON.errors.message
										console.log("temp-",message)
                                 sameData(message,  "#error_block") //
                                 }    //
                               
                               
                                   errmssge=error.responseJSON.status;	
                                   console.log("Error responseJSON", error.responseJSON);
                               }
                               else{
                                        console.log("Error !!!");
                                } 
                           }
                       });		
           }
       })
       
       
       })