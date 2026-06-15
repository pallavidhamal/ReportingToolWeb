$(document).ready(function () {
	
	//var contextPath=request.getContextPath();
		console.log("contextPath", contextPath);
	
	console.log("login js loaded 111111111111");
	localStorage.clear();
	//login form submit
	$("#loginForm").on("submit", function(e){
		e.preventDefault();
		if(NotAllowedNullVal($("#email"), "Email", "#error_block"))
		     if(NotAllowedNullVal($("#password"), "Password", "#error_block")){
		    		 console.log("login form submitted");
			    		 	var form_data={
			    				"username": $('#email').val(),
			    				"password": $('#password').val(),
			    			}
		    					
		    				$.post({
		    					url: server_url + "auth/signin",
		    				 	contentType: "application/json",
		    					data : JSON.stringify(form_data),
		    					success : function(response) {
		    							console.log("response ok",response);
		    							
		    							localStorage.setItem('userId', response.payload.userId);
		    							localStorage.setItem('username', response.payload.username);
		    							localStorage.setItem('role', response.payload.role);
		    							localStorage.setItem('accessToken', response.payload.accessToken);
		    							
		    							window.location.href = contextPath + "customerMaster";
		    					},
		    			        error: function (error) {
		    			        	errorBlock("#error_block","Username or Password is Incorrect !!! Please try again...");
		    				 		console.log(error); 
		    			        }
		    			});
		    //				window.location.href = contextPath + "customerMaster";

		}
	})
})