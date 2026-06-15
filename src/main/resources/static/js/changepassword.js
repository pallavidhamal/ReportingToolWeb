$(document).ready(function () {

	$("#username").val(ls_username);
});
	
	
	
$(document).on("click", "#changepassword", function () {
	
	
	if(NotAllowedNullVal($("#password"), "Password", "#error_block"))
		if(NotAllowedNullVal($("#confirmpassword"), "confirmpassword", "#error_block"))
		if(confirmPassword($("#confirmpassword"), $("#password"), "#error_block")){
		 	var form_data={
				"username": ls_username,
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
			 		console.log(error); 
			 		ajaxerrormsg(error);
		        }
		});
	}
})