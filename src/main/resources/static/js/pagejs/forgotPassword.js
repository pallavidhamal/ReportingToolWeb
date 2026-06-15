$(document).ready(function () {
	console.log("Forgot password js loaded");
	//forgot form submit
	$("#forgotPasswordForm").on("submit", function(e){
		e.preventDefault();
		
		if(NotAllowedNullVal($("#mobile"), "Mobile", "#error_block")){
					console.log("Forgot form Submitted");
					var mobile_form_data={
							"userMobileNo": $("#mobile").val()
						}
							console.log('mobile_form_data =', mobile_form_data);
						$.post({
							url: server_url + "auth/sendForgetPasswordResetLink",
						 	contentType: "application/json",
							data : JSON.stringify(mobile_form_data),
							success : function(response) {
								console.log("forgot res",response);
								$('#successModal').modal('show');
								//setTimeout(function() { window.location.href =  "http://localhost:8080/invoicingweb"; }, 5000);
								setTimeout(function() { 
									window.location.href = app_url;
									//window.location.href =  "http://125.99.153.126:8085/invoicingweb"; 
									}, 5000);
							},
					        error: function (error) {
						 		console.log(error);
						 		console.log(error.responseJSON);
						}
					});
		}
	})
	
})