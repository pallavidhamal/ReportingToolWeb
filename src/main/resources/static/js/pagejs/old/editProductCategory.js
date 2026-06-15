$(document).ready(function () {
	
	  var local = getUrlParameter("id");
	
	 $.ajax({
		    type: 'GET',
		    url: server_url + `categoryMaster/getExpenseCategoryInfoByCategoryID/${local}`,
		    enctype: 'multipart/form-data',
		    headers: authHeader,
		    processData: false,
		    contentType: false,
		    data: null,
		    success: function (response) {
		    	
		    	console.log("I am in edit Expense Category")
		    	console.log("response", response);
		      $('#editExpenseCatName').val(response.payload.expenseCategoryName);		     
		      $('#expenseCategoryId').val(response.payload.expenseCategoryID);
		     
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
		  
		  
		//EDIT API CALLING
		  
	 	$("#editExpenseCategory").on("submit", function(e){
		e.preventDefault();
		if(NotAllowedNullVal($("#editExpenseCatName"), "Expense Category Name", "#error_block"))
		
		
		{
						
						var edit_form_data={
								
								"categoryName": $('#editExpenseCatName').val(),
								"categoryID": $('#expenseCategoryId').val()
								
								
						}
						$.post({
							url: server_url + `categoryMaster/updateExpenseCategory`,
						 	contentType: "application/json",
						 	headers: authHeader,
							data : JSON.stringify(edit_form_data),
							success : function(response) {
								console.log("edit", response);
								if(response.status == "OK") {
									//location.reload(true);
							    	 $( "#success_block").empty();
									 $( "#success_block").show();
									 $( "#success_block").append('Form Submitted successfully !');
									 setTimeout(function(){ $( "#success_block").hide(); }, 3000);
								 setTimeout(function(){ window.location.href = contextPath + `/expenseCategoryMaster`;}, 1000);
										
								}
							},
					        error: function (error) {
						 		console.log(error);
					    	if( error.responseJSON != undefined){
								errmssge=error.responseJSON.status;	
								console.log("Error responseJSON", error.responseJSON);
							}
							else{
					   	  		console.log("Error !!!");
					     	} 
						}
					});
		}
	})
	
	
})