$(document).ready(function () {
	
	
	


});


function concatNameLoc() {

   $("#customerCompanyNameLoc").val( $("#customerCompanyName").val() + $("#customerCompanyLoc").val())     ;
}

//        $("#addCustomer").on("submit", function(e){ 
$(document).on("click", "#addCustomerSubmit", function (e) {
	
	if($("#customerEmailId").val() !== "") {
		validateEmail($("#customerEmailId").val(), "Email Id", "#error_block")
	}
	if($("#customerPhone").val() !== "") {
		phoneValidation($("#customerPhone").val(), "Phone", "#error_block")
	}
	
	
	
   console.table("Check Value :---",$("#gstRegistrationType").val());

   e.preventDefault();
    
   if(NotAllowedNullVal($("#customerFirstName"), "First Name", "#error_block"))
   if(NotAllowedNullVal($("#customerLastName"), "Last Name", "#error_block"))
	if(NotAllowedNullVal($("#customerCompanyName"), "Company Name", "#error_block"))
	if(NotAllowedNullVal($("#customerCompanyLoc"), "Company Location", "#error_block"))
   if(NotAllowedNullVal($("#customerPhone"), "Phone Number", "#error_block"))
   	{
					
       console.log("I am at add form data")
       var add_form_data={
            "title": $('#customerTitle').val(),
            "fname": $('#customerFirstName').val(),
            "lname": $('#customerLastName').val(),
            "cname": $('#customerCompanyName').val(),
			"cloc": $('#customerCompanyLoc').val(),
			"cnameloc": $('#customerCompanyNameLoc').val(),
			
            "email": $('#customerEmailId').val() !== "" ? $('#customerEmailId').val() : null,
            "phone": $('#customerPhone').val() !== "" ? $('#customerPhone').val() : null,

            "fulladdress": $('#customerFullBillAdd').val() !== "" ? $('#customerFullBillAdd').val() : null,
            "city": $('#customerBillCity').val() !== "" ? $('#customerBillCity').val() : null,
            "state": $('#customerBillState').val() !== "" ? $('#customerBillState').val() : null,
            "country": $('#customerBillCountry').val() !== "" ? $('#customerBillCountry').val() : null,
            "pincode": $('#customerBillPin').val() !== "" ? $('#customerBillPin').val() : null,
            
            "taxRegistrationNo": $('#customerTaxRegNo').val() !== "" ? $('#customerTaxRegNo').val() : null,
            "cstRegistrationNo": $('#customerCstRegNo').val() !== "" ? $('#customerCstRegNo').val() : null,
            "panNo": $('#customerPanNo').val() !== "" ? $('#customerPanNo').val() : null,
            "gsttype": $('#gstRegistrationType').val() !== "" ? $('#gstRegistrationType').val() : null,
            "gstin": $('#customerGstIN').val() != "" ? $('#customerGstIN').val() : null,
            
            "status" : "ACTIVE"
       }
                    
    	console.log(add_form_data);
                       
       $.post({
           url: server_url + `customer/add`,
           contentType: "application/json",
           headers: authHeader,
           data : JSON.stringify(add_form_data),
           success : function(response) {
               console.log("i am in success");
               
               if(response.status == "OK") {
                   //location.reload(true);
					ajaxsuccessmsg('Form Submitted successfully !');
				 	setTimeout(function(){ window.location.href =contextPath+ `customerMaster`;}, 1000);
               }
           },
           error: function (error) {
               ajaxerrormsg(error);
       		}
       });		
   }
})