$(document).ready(function () {
 //Add Vendor
 
	/* $.ajax({
		type: 'GET',
		url: server_url + `currencyMaster/getAllCurrencyLists`,
		enctype: 'multipart/form-data',
		headers: authHeader,
		processData: false,
		contentType: false,
		data: null,
		success: function (response) {
			
	    	for ( i = 0; i < response.payload.length; ++i ) {
	          	$('#vendorCurrency').append(` <option value="${response.payload[i].currencyID}">${response.payload[i].currencyName}</option>`);
	        }
	    	console.log("I am in currency dropdown")
	    	console.log("re", response);
	     
	    },	                                       	    
	     error: function (error) {
	       console.log(error);
	      ajaxerrormsg(error);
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
	         	$('#vendorPaymentMethod').append(` <option value="${response.payload[i].paymentMethodID}">${response.payload[i].paymentMethodName}</option>`);
	        }
	    },	                                       	    
	     error: function (error) {
	       console.log(error);
	       ajaxerrormsg(error);
	    }
	  })
	  
	$('#Addcheckbox').click(function(){
	  setShippingAddress();
	})	 
		*/
	
})	  
$(document).on("click", "#addVendorSubmit", function (e) {	

	e.preventDefault();
if(NotAllowedNullVal($("#vendorFirstName"), "First Name", "#error_block"))
	if(NotAllowedNullVal($("#vendorLastName"), "Last Name", "#error_block"))
		if(NotAllowedNullVal($("#vendorCompanyName"), "Company Name", "#error_block"))
			if(NotAllowedNullVal($("#vendorEmailId"), "Email Id", "#error_block"))
				if(validateEmail($("#vendorEmailId").val(), "Email Id", "#error_block"))					
					if(NotAllowedNullVal($("#vendorGstIN").val(), "GSTIN", "#error_block"))
					if(phoneValidation($("#vendorPhone").val(), "Phone", "#error_block"))
					{
						
						var add_form_data={
						 	//"title": $('#vendorTitle').val(),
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
							
							"gstRegistrationNo": $('#vendorGstRegNo').val(),
							"gstin": $('#vendorGstIN').val(),
							"taxRegistrationNo": $('#vendorTaxRegNo').val(),
							"cstRegistrationNo": $('#vendorCstRegNo').val(),
							"panNo": $('#vendorPanNo').val(),
						}
							
						$.post({
							url: server_url + `vendarMaster/add`,
						 	contentType: "application/json",
						 	headers: authHeader,
							data : JSON.stringify(add_form_data),
							success : function(response) {
								console.log("add_form_data-",add_form_data);
								console.log("post new vendor succeed",response);
								
								if(response.status == "OK") {
									//location.reload(true);
									// SUBMIT MESSAGE
									//	successBlock('Form Submitted successfully !', "#success_block");
								 	//	setTimeout(function(){ window.location.href = contextPath+`vendorMaster`;}, 1000);
										
										ajaxsuccessmsg('Form Submitted successfully !');
										setTimeout(function(){ window.location.href =contextPath+ `vendorMaster`;}, 1000);
										
								}
							},
							error: function (error) {
							              console.log(error);
							          		ajaxerrormsg(error);
							      		}
					});		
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