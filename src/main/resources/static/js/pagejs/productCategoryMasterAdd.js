$(document).ready(function () {
	  
	  //Add GST
	  
	 $("#addProductCategory").on("submit", function(e){
		 
		e.preventDefault();
			if(NotAllowedNullVal($("#productCatName"), "Product Category Name", "#error_block"))
				{
						var add_form_data={
							"name": $('#productCatName').val(),
						
						}
							
						$.post({
							url: server_url + `category/add`,
						 	contentType: "application/json",
						 	headers: authHeader,
							data : JSON.stringify(add_form_data),
							success : function(response) {
								console.log("i am in success");
								
								console.log("response" +response);
								
								if(response.status == "OK") {
									//location.reload(true);
							    	 $( "#success_block").empty();
									 $( "#success_block").show();
									 $( "#success_block").append('Form Submitted successfully !');
									 setTimeout(function(){ $( "#success_block").hide(); }, 3000);
								 setTimeout(function(){ window.location.href = contextPath+ `productCategoryMaster`;}, 1000);
									
								}
							},
					        error: function (error) {
						 		console.log(error);
					    	ajaxerrormsg(error);
						}
					});		
		}
	})
	

		

	
	
	
	
	
	
})