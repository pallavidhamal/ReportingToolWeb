$(document).ready(function () {

	var local = getUrlParameter("id");
	  
	$.ajax({
		    type: 'GET',
		    url: server_url + `user/getUserById/${local}`,
		//    enctype: 'multipart/form-data',
		    headers: authHeader,
		//    processData: false,
		 //   contentType: false,
		//   data: null,
		    success: function (response) {
		    	
		    	console.log("I am in editraw material")
		    	console.log("response", response);
		      
				$('#username').val(response.payload.username);	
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
});
	
	
	
$(document).on("click", "#changepassword", function () {
	
	
	if(NotAllowedNullVal($("#password"), "Password", "#error_block"))
		if(NotAllowedNullVal($("#confirmpassword"), "confirmpassword", "#error_block"))
		if(confirmPassword($("#confirmpassword"), $("#password"), "#error_block")){
		 	var form_data={
				"username": $('#username').val(),
				"password": $('#password').val(),
				"confirmpassword": $('#confirmpassword').val(),
			}
				
			$.post({
				url: server_url + "auth/setNewPassword",
			 	contentType: "application/json",
                headers: authHeader,
			 	contentType: "application/json",
				data : JSON.stringify(form_data),
				success : function(response) {
					
					
					
					window.location.href = contextPath + "login";
				},
		        error: function (error) {
		        	ajaxerrormsg(error);
		        }
		});
	}
})