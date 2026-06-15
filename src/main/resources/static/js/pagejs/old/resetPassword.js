$(document).ready(function () {
	console.log("reset password js loaded");
	
	// get variable from url
	function GetURLParameter(){
	   return window.location.search.substring(1);
	}
	var mobileVariable = GetURLParameter();
	
	//reset form submit
	$("#resetPasswordForm").on("submit", function(e){
		e.preventDefault();
		if(NotAllowedNullVal($("#newPassword"), "New Password", "#error_block"))
			if(NotAllowedNullVal($("#confirmPassword"), "Confirm Password", "#error_block"))
				if(confirmPassword($("#newPassword").val(), $("#confirmPassword").val(), "#error_block"))
					if(minPassword($("#newPassword").val(), "#error_block"))
						if(minPassword($("#confirmPassword").val(), "#error_block")){
							$('.loaderwrap').show(); $('.spinner').show();
							console.log("Reset form Submitted");
							var reset_form_data={ 
								"userMobileNo": mobileVariable,
								//"userMobileNo": "7304798491",
							    "password": $("#newPassword").val()
							}
							console.log('reset_form_data =', reset_form_data);
							$.post({
								url: server_url + "auth/resetPasswordViaEmailLink",
							 	contentType: "application/json",
								data : JSON.stringify(reset_form_data),
								success : function(response) {
									$('.loaderwrap').hide(); $('.spinner').hide();
									console.log("res res",response);
									$('#resetModal').modal('show');
									//setTimeout(function() { window.location.href =  "http://localhost:8080/invoicingweb"; }, 5000);
									setTimeout(function() { 
										window.location.href = app_url;
										//window.location.href =  "http://125.99.153.126:8085/invoicingweb"; 
									}, 5000);
								},
						        error: function (error) {
						        	$('.loaderwrap').hide(); $('.spinner').hide();
							 		console.log(error);
							 		console.log("err", error.responseJSON);
							 		if(error.responseJSON != undefined){
										errorBlock("#error_block", error.responseJSON.errors.message);
									}
									else{
										errorBlock("#error_block", "Server error ! Please contact the Administrator");
									}
						        }
							});
		}
	})
	
})