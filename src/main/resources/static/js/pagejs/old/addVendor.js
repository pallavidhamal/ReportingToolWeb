$(document).ready(function () {
 //Add Vendor
 
  function sameData(valId, errDiv){  //innerUse
//	console.log(val.val());
	 
		 $(errDiv).empty();
		 $(errDiv).show();
		 $(errDiv).append( '  Duplicate Comapny Name!');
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
                                                 $('#vendorCurrency').append(`
                                                    <option value="${response.payload[i].currencyID}">${response.payload[i].currencyName}</option>
      `   
                                                         );
                                                    }
		                        
		                     
		    	
		                        	console.log("I am in currency dropdown")
		                        	console.log("re", response);
		                       
		                           
		                         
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
                                                 $('#vendorPaymentMethod').append(`
                                                    <option value="${response.payload[i].paymentMethodID}">${response.payload[i].paymentMethodName}</option>
      `   
                                                         );
                                                    }
		                        
		                     
		    	
		                        	console.log("I am in payment dropdown")
		                        	console.log("re", response);
		                       
		                           
		                         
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
			   $('#vendorShippState').val($('#vendorBillState').val());
			    $('#vendorShippCity').val($('#vendorBillCity').val());
			    $('#vendorShippCountry').val($('#vendorBillCountry').val());
			    $('#vendorShippPin').val($('#vendorBillPin').val());
 				$('#vendorShippAdd').val($('#vendorBillAdd').val());
			
			    $('#vendorShippState').attr('disabled', 'disabled');
				$('#vendorShippCity').attr('disabled', 'disabled');
				$('#vendorShippCountry').attr('disabled', 'disabled');
				$('#vendorShippPin').attr('disabled', 'disabled');
				$('#vendorShippAdd').attr('disabled', 'disabled');
			  } else {
			    $('#vendorShippState').removeAttr('disabled');
			    $('#vendorShippCity').removeAttr('disabled');
			    $('#vendorShippCountry').removeAttr('disabled');
			    $('#vendorShippPin').removeAttr('disabled');
			    $('#vendorShippAdd').removeAttr('disabled');
			  }
			}
			
			$('#Addcheckbox').click(function(){
			  setShippingAddress();
			})	 
		
	  
	 $("#addVendor").on("submit", function(e){ 
		 
		e.preventDefault();
			if(NotAllowedNullVal($("#vendorFirstName"), "First Name", "#error_block"))
			if(NotAllowedNullVal($("#vendorLastName"), "Last Name", "#error_block"))
			if(NotAllowedNullVal($("#vendorCompanyName"), "Company Name", "#error_block"))
			if(NotAllowedNullVal($("#vendorEmailId"), "Email Id", "#error_block"))
			if(validateEmail($("#vendorEmailId").val(), "Email Id", "#error_block"))
			if(phoneValidation($("#vendorPhone").val(), "Phone", "#error_block"))
		    if(NotAllowedNullVal($("#vendorGstRegNo"), "GST Registration no", "#error_block")) 
		    if(NotAllowedNullVal($("#vendorPanNo"), "Pan no", "#error_block"))
		    if(validateGst($("#vendorGstRegNo").val(), "GST Registration no", "#error_block"))
			
				{
				
				
					
						
						var add_form_data={
						 	"title": $('#vendorTitle').val(),
							"vendorFirstName": $('#vendorFirstName').val(),
							"vendorLastName": $('#vendorLastName').val(),
							"companyName": $('#vendorCompanyName').val(),
							"vendorEmailID": $('#vendorEmailId').val(),
							"vendorContactNo": $('#vendorPhone').val(),
							"fax": $('#vendorFax').val(),
							"website": $('#vendorWebsite').val(),
							"billingAddress": $('#vendorBillAdd').val(),
							"billingCity": $('#vendorBillCity').val(),
							"billingState": $('#vendorBillState').val(),
							"billingCountry": $('#vendorBillCountry').val(),
							"billingPinCode": $('#vendorBillPin').val(),
							"shippingAddress": $('#vendorShippAdd').val(),
							"shippingCity": $('#vendorShippCity').val(),
							"shippingState": $('#vendorShippState').val(),
							"shippingCountry": $('#vendorShippCountry').val(),
							"shippingPinCode": $('#vendorShippPin').val(),
							"gstRegistrationNo": $('#vendorGstRegNo').val(),
							"gstin": $('#vendorGstIN').val(),
							"taxRegistrationNo": $('#vendorTaxRegNo').val(),
							"cstRegistrationNo": $('#vendorCstRegNo').val(),
							"panNo": $('#vendorPanNo').val(),
							"prefPaymentMethod": $('#vendorPaymentMethod').val(),
							"prefDelieveryMethod": $('#vendorDeliveryMethod').val(),
							"paymentTerms": $('#vendorTerms').val(),
							"currencyName": $('#vendorCurrency').val(),
							"openingBalance": $('#vendorOpeningBal').val(),
							"paymentDate": $('#vendorAsOf').val(),
							"paysWith": $('#vendorPayWith').val(),
							
						
						}
							
						$.post({
							url: server_url + `vendorMaster/addNewVendor`,
						 	contentType: "application/json",
						 	headers: authHeader,
							data : JSON.stringify(add_form_data),
							success : function(response) {
								console.log("add_form_data-",add_form_data);
								console.log("post new vendor succeed",response);
								
								if(response.status == "OK") {
									//location.reload(true);
									// SUBMIT MESSAGE
								    	 $( "#success_block").empty();
										 $( "#success_block").show();
										 $( "#success_block").append('Form Submitted successfully !');
										 setTimeout(function(){ $( "#success_block").hide(); }, 3000);
								 setTimeout(function(){ window.location.href = contextPath+`/vendorMaster`;}, 1000);
									
									
								}
							},
					        error: function (error) {
						 		console.log(error);
					    	if( error.responseJSON != undefined){
					    	
					    	
					    	
					    	  if(error.responseJSON.status == "DUPLICATE_ENTITY"){ //
					    	  sameData($("#vendorCompanyName").val(),  "#error_block") //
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