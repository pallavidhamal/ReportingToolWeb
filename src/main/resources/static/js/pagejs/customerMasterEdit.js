

function concatNameLoc() {

   $("#editCustomerCompanyNameLoc").val( $("#editCustomerCompanyName").val() + $("#editCustomerCompanyLoc").val())     ;
}

$(document).ready(function () {
 //edit customer
// var local = localStorage.getItem("dataId");
   var local = getUrlParameter("id");
	//var customerID
		                     
	 $.ajax({
        type: 'GET',
        url: server_url + `customer/getById/${local}`,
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
             $('#editCustomerFirstName').val(response.payload.fname);
             $('#editCustomerLastName').val(response.payload.lname);
             $('#editCustomerCompanyName').val(response.payload.cname);
			 $('#editCustomerCompanyLoc').val(response.payload.cloc);
			 $('#editCustomerCompanyNameLoc').val(response.payload.cnameloc);
			 
			 
             $('#editCustomerEmailId').val(response.payload.email);
             $('#editCustomerPhone').val(response.payload.phone);
             
             $('#editCustomerBillAdd').val(response.payload.fulladdress);
             $('#editCustomerBillCity').val(response.payload.city);
             $('#editCustomerBillState').val(response.payload.state);
             $('#editCustomerBillCountry').val(response.payload.country);
             $('#editCustomerBillPin').val(response.payload.pincode);
             
             $('#editCustomerGstRegType').val(response.payload.gsttype);
             $('#editCustomerGstIN').val(response.payload.gstin);
             
             
             $('#editCustomerTaxRegNo').val(response.payload.taxRegistrationNo);
             $('#editCustomerCstRegNo').val(response.payload.cstRegistrationNo);
             $('#editCustomerPanNo').val(response.payload.panNo);
             
         
	    },	                                       	    
         error: function (error) {
           ajaxerrormsg(error);
        }
      })
	 
	  
$(document).on("click", "#editCustomerSubmit", function (e) {
			 
		e.preventDefault();
		if(NotAllowedNullVal($("#editCustomerFirstName"), "First Name", "#error_block"))
		 if(NotAllowedNullVal($("#editCustomerLastName"), "Last Name", "#error_block"))
			if(NotAllowedNullVal($("#editCustomerCompanyName"), "Company Name", "#error_block"))
          if(NotAllowedNullVal($("#editCustomerPhone"), "Phone Number", "#error_block"))
	//	if(validateEmail($("#editCustomerEmailId").val(), "Email", "#error_block"))
			{
						
			var form_data={       
				"id":local,
                "title": $('#editCustomerTitle').val() !== "" ? $('#editCustomerTitle').val() : null,
                "fname": $('#editCustomerFirstName').val() !== "" ? $('#editCustomerFirstName').val() : null,
                "lname": $('#editCustomerLastName').val() !== "" ? $('#editCustomerLastName').val() : null,
                "cname": $('#editCustomerCompanyName').val() !== "" ? $('#editCustomerCompanyName').val() : null,
				"cloc": $('#editCustomerCompanyLoc').val(),
				"cnameloc": $('#editCustomerCompanyNameLoc').val(),					
                "email": $('#editCustomerEmailId').val() !== "" ? $('#editCustomerEmailId').val() : null,
                "phone": $('#editCustomerPhone').val() !== "" ? $('#editCustomerPhone').val() : null,
               // "fax": $('#editCustomerFax').val() !== "" ? $('#editCustomerFax').val() : null,
               // "website": $('#editCustomerWebsite').val() !== "" ? $('#editCustomerWebsite').val() : null,
                "fulladdress": $('#editCustomerBillAdd').val() !== "" ? $('#editCustomerBillAdd').val() : null,
                "city": $('#editCustomerBillCity').val() !== "" ? $('#editCustomerBillCity').val() : null,
                "state": $('#editCustomerBillState').val() !== "" ? $('#editCustomerBillState').val() : null,
                "country": $('#editCustomerBillCountry').val() !== "" ? $('#editCustomerBillCountry').val() : null,
                "pincode": $('#editCustomerBillPin').val() !== "" ? $('#editCustomerBillPin').val() : null,
             
                "gsttype": $('#editCustomerGstRegType').val() !== "" ? $('#editCustomerGstRegType').val() : null,
                "gstin": $('#editCustomerGstIN').val() !== "" ? $('#editCustomerGstIN').val() : null,
                "taxRegistrationNo": $('#editCustomerTaxRegNo').val() !== "" ? $('#editCustomerTaxRegNo').val() : null,
                "cstRegistrationNo": $('#editCustomerCstRegNo').val() !== "" ? $('#editCustomerCstRegNo').val() : null,
                "panNo": $('#editCustomerPanNo').val() !== "" ? $('#editCustomerPanNo').val() : null,
               }
               
					console.log(form_data);
            	$.ajax({
						type :'PUT',
                   		url: server_url + "customer/update",
                       	contentType: "application/json",
                       	headers: authHeader,
                       	data : JSON.stringify(form_data),
                       	success : function(response) {
                           	console.log("Calling",response)  ;
                           	console.log(form_data)  ;
                           	if(response.status == "OK") {
                           		//location.reload(true);
									// SUBMIT MESSAGE
					    		ajaxsuccessmsg('Form Update successfully !');
						 	 	setTimeout(function(){ window.location.href = contextPath+`customerMaster`;}, 1000);
                       		}
                       },
                     	error: function (error) {
                   			console.log(error);
               				ajaxerrormsg(error);
                       }
                   });
				}
			})
	 });