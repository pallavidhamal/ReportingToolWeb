$(document).ready(function () {
	  
	  //Add GST
	  
	 $("#addExpenseCategory").on("submit", function(e){
		 
		e.preventDefault();
			if(NotAllowedNullVal($("#expenseCatName"), "Expense Category Name", "#error_block"))
				
			
				{
					
						
						var add_form_data={
							"categoryName": $('#expenseCatName').val(),
						
						}
							
						$.post({
							url: server_url + `categoryMaster/addNewExpenseCategory`,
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
								 setTimeout(function(){ window.location.href = contextPath+ `/expenseCategoryMaster`;}, 1000);
									
								}
							},
					        error: function (error) {
						 		console.log(error);
					    	if( error.responseJSON != undefined){
								errmssge=error.responseJSON.status;	
								console.log("Error responseJSON", error.responseJSON);
								console.log("Error responseJSON", error.responseJSON.status);
								
								
								if (error.responseJSON.status=="DUPLICATE_ENTITY"){
									
									 errorBlock("#error_block", error.responseJSON.errors.message);
								}
							}
							else{
					   	  		console.log("Error !!!");
					     	} 
						}
					});		
		}
	})
	

		

	
	
	
	
	
	
})