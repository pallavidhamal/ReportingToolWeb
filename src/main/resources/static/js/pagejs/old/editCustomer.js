$(document).ready(function () {
 //edit customer
// var local = localStorage.getItem("dataId");
   var local = getUrlParameter("id");
	var customerID
	
	      
	
                    	
								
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
                                                 $('#editCustomerCurrency').append(`
                                                    <option value="${response.payload[i].currencyID}">${response.payload[i].currencyName}</option>
      `   
                                                         );
                                                    }
		                        
		                     
		    						 $.ajax({
		                        type: 'GET',
		                        url: server_url + `customerMaster/getCustomerInfoDetailsByCustomerId/${local}`,
	                    	    enctype: 'multipart/form-data',
		                        headers: authHeader,
		                        processData: false,
		                        contentType: false,
		                        data: null,
		                        success: function (response) {
		                        
		                     
		    	
		                            	console.log("Billing address",response)
		                            	//console.log("I am in edit customer",response.payload.prefPaymentMethod)
		                        	  
		                            	 customerID = response.payload.customerId;
		                             $('#editCustomerTitle').val(response.payload.title);
                                     $('#editCustomerFirstName').val(response.payload.firstName);
                                     $('#editCustomerLastName').val(response.payload.lastName);
                                     $('#editCustomerCompanyName').val(response.payload.companyName);
                                     $('#editCustomerEmailId').val(response.payload.emailId);
                                     $('#editCustomerPhone').val(response.payload.mobileNumber);
                                     $('#editCustomerFax').val(response.payload.fax);
                                     $('#editCustomerWebsite').val(response.payload.website);
                                     $('#editCustomerBillAdd').val(response.payload.billingAddress);
                                     $('#editCustomerBillCity').val(response.payload.billingCity);
                                     $('#editCustomerBillState').val(response.payload.billingState);
                                     $('#editCustomerBillCountry').val(response.payload.billingCountry);
                                     $('#editCustomerBillPin').val(response.payload.billingPinCode);
                                     $('#editCustomerShippAdd').val(response.payload.shippingAddress);
                                     $('#editCustomerShippCity').val(response.payload.shippingCity);
                                     $('#editCustomerShippState').val(response.payload.shippingState);
                                     $('#editCustomerShippCountry').val(response.payload.shippingCountry);
                                     $('#editCustomerShippPin').val(response.payload.shippingPinCode);
                                     $('#editCustomerGstRegType').val(response.payload.gstRegistrationNo);
                                     $('#editCustomerGstIN').val(response.payload.gstin);
                                     $('#editCustomerTaxRegNo').val(response.payload.taxRegistrationNo);
                                     $('#editCustomerCstRegNo').val(response.payload.cstRegistrationNo);
                                     $('#editCustomerPanNo').val(response.payload.panNo);
                                     $('#editCustomerPaymentMethod').val(response.payload.paymentMethodID);
									//$('#editCustomerPaymentMethod').val("5");
                                     $('#editCustomerDeliveryMethod').val(response.payload.prefDelieveryMethod);
                                     $('#editCustomerTerms').val(response.payload.paymentTerms);
                                     $('#editCustomerCurrency').val(response.payload.currencyID);
                                     $('#editCustomerOpeningBal').val(response.payload.openingBalance);
                                     $('#editCustomerAsOf').val(response.payload.paymentDate);
                                    //  $('#editCustomerAsOf').val("2023-03-23");
                                     $('#editCustomerPayWith').val(response.payload.paysWith);
     											
						                     //for address checked
			 	function setShippingAddress(){
			  if ($("#Addcheckbox").is(":checked")) {
			   $('#editCustomerShippState').val($('#editCustomerBillState').val());
			    $('#editCustomerShippCity').val($('#editCustomerBillCity').val());
			    $('#editCustomerShippCountry').val($('#editCustomerBillCountry').val());
			    $('#ediltCustomerShippPin').val($('#editCustomerBillPin').val());
 				$('#editCustomerShippAdd').val($('#editCustomerBillAdd').val());
			
			    $('#editCustomerShippState').attr('disabled', 'disabled');
				$('#editCustomerShippCity').attr('disabled', 'disabled');
				$('#editCustomerShippCountry').attr('disabled', 'disabled');
				$('#editCustomerShippPin').attr('disabled', 'disabled');
				$('#editCustomerShippAdd').attr('disabled', 'disabled');
			  } else {
			    $('#editCustomerShippState').removeAttr('disabled');
			    $('#editCustomerShippCity').removeAttr('disabled');
			    $('#editCustomerShippCountry').removeAttr('disabled');
			    $('#editCustomerShippPin').removeAttr('disabled');
			    $('#editCustomerShippAdd').removeAttr('disabled');
			  }
			}
			
			$('#Addcheckbox').click(function(){
			  setShippingAddress();
			})
                                     
                                     
		                           
		                           
		                         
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
                                                 $('#editCustomerPaymentMethod').append(`
                                                    <option value="${response.payload[i].paymentMethodID}">${response.payload[i].paymentMethodName}</option>
      `   
                                                         );
                                                    }
		                        
		                     
		    	
		                        	//console.log("I am in payment dropdown",response.payload)
		                        
		                       
		                           
		                         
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
								
	  
	 $("#editCustomer").on("submit", function(e){ 
		 
		e.preventDefault();
			if(NotAllowedNullVal($("#editCustomerFirstName"), "First Name", "#error_block"))
			if(NotAllowedNullVal($("#editCustomerLastName"), "Last Name", "#error_block"))
		//	if(phoneValidation($("#editCustomerPhone").val(), "Phone", "#error_block"))
		//	if(validateEmail($("#editCustomerEmailId").val(), "Email", "#error_block"))
				{
					
						
					var form_data={       
										"customerId":customerID,
			                            "title": $('#editCustomerTitle').val() !== "" ? $('#editCustomerTitle').val() : null,
			                            "firstName": $('#editCustomerFirstName').val() !== "" ? $('#editCustomerFirstName').val() : null,
			                            "lastName": $('#editCustomerLastName').val() !== "" ? $('#editCustomerLastName').val() : null,
			                            "companyName": $('#editCustomerCompanyName').val() !== "" ? $('#editCustomerCompanyName').val() : null,
			                            "emailId": $('#editCustomerEmailId').val() !== "" ? $('#editCustomerEmailId').val() : null,
			                            "mobileNumber": $('#editCustomerPhone').val() !== "" ? $('#editCustomerPhone').val() : null,
			                            "fax": $('#editCustomerFax').val() !== "" ? $('#editCustomerFax').val() : null,
			                            "website": $('#editCustomerWebsite').val() !== "" ? $('#editCustomerWebsite').val() : null,
			                            "billingAddress": $('#editCustomerBillAdd').val() !== "" ? $('#editCustomerBillAdd').val() : null,
			                            "billingCity": $('#editCustomerBillCity').val() !== "" ? $('#editCustomerBillCity').val() : null,
			                            "billingState": $('#editCustomerBillState').val() !== "" ? $('#editCustomerBillState').val() : null,
			                            "billingCountry": $('#editCustomerBillCountry').val() !== "" ? $('#editCustomerBillCountry').val() : null,
			                            "billingPinCode": $('#editCustomerBillPin').val() !== "" ? $('#editCustomerBillPin').val() : null,
			                            "shippingAddress": $('#editCustomerShippAdd').val() !== "" ? $('#editCustomerShippAdd').val() : null,
			                            "shippingCity": $('#editCustomerShippCity').val() !== "" ? $('#editCustomerShippCity').val() : null,
			                            "shippingState": $('#editCustomerShippState').val() !== "" ? $('#editCustomerShippState').val() : null,
			                            "shippingCountry": $('#editCustomerShippCountry').val() !== "" ? $('#editCustomerShippCountry').val() : null,
			                            "shippingPinCode": $('#editCustomerShippPin').val() !== "" ? $('#editCustomerShippPin').val() : null,
			                            "gstRegistrationNo": $('#editCustomerGstRegNo').val() !== "" ? $('#editCustomerGstRegNo').val() : null,
			                            "gstin": $('#editCustomerGstIN').val() !== "" ? $('#editCustomerGstIN').val() : null,
			                            "taxRegistrationNo": $('#editCustomerTaxRegNo').val() !== "" ? $('#editCustomerTaxRegNo').val() : null,
			                            "cstRegistrationNo": $('#editCustomerCstRegNo').val() !== "" ? $('#editCustomerCstRegNo').val() : null,
			                            "panNo": $('#editCustomerPanNo').val() !== "" ? $('#editCustomerPanNo').val() : null,
			                            "prefPaymentMethod": $('#editCustomerPaymentMethod').val() !== "" ? $('#editCustomerPaymentMethod').val() : null,
			                            "prefDelieveryMethod": $('#editCustomerDeliveryMethod').val() !== "" ? $('#editCustomerDeliveryMethod').val() : null,
			                            "paymentTerms": $('#editCustomerTerms').val() !== "" ? $('#editCustomerTerms').val() : null,
			                            "currencyName": $('#editCustomerCurrency').val() !== "" ? $('#editCustomerCurrency').val() : null,
			                            "openingBalance": $('#editCustomerOpeningBal').val() !== "" ? $('#editCustomerOpeningBal').val() : null,
			                            "paymentDate": $('#editCustomerAsOf').val() !== "" ? $('#editCustomerAsOf').val() : null,
			                            "paysWith": $('#editCustomerPayWith').val() !== "" ? $('#editCustomerPayWith').val() : null,
		                           }
										console.log(form_data);
		                           $.post({
		                           	url: server_url + "customerMaster/updateCustomerInfoDetails",
 			                           contentType: "application/json",
 			                           headers: authHeader,
			                           data : JSON.stringify(form_data),
			                           success : function(response) {
			                           	console.log("Calling",response)  ;
			                           	console.log(form_data)  ;
			                           	if(response.status == "OK") {
                                       //location.reload(true);
												// SUBMIT MESSAGE
								    	 $( "#success_block").empty();
										 $( "#success_block").show();
										 $( "#success_block").append('Form Submitted successfully !');
										 setTimeout(function(){ $( "#success_block").hide(); }, 3000);
									 setTimeout(function(){ window.location.href = contextPath+`/customerMaster`;}, 1000);

                                       
                                   }
			                           },
  		                             	error: function (error) {
 		                           		console.log(error);
			                           }
		                           });
		                      
		                      
						
						
						          
							
							
		}
	})
	
	
	})