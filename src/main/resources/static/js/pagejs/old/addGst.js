$(document).ready(function () {
	 
    function sameData(message, errDiv){  //innerUse
    	   //	console.log(val.val());
    	        
    	            $(errDiv).empty();
    	            $(errDiv).show();
    	            $(errDiv).append(message);
    	           setTimeout(function(){  $(errDiv).hide(); }, 3000);
    	            return false;
    	        
    	   }
	  //Add GST
	  
	 $("#addGst").on("submit", function(e){
		 
		e.preventDefault();
			if(NotAllowedNullVal($("#value"), "% Value", "#error_block"))
			if(numberValidation1($("#value").val(), "% Value", "#error_block"))
			if(NotAllowedNullVal($("#desc"), "Description", "#error_block"))
				{
					
						
						var add_form_data={
							"percentValue": $('#value').val(),
							"description": $('#desc').val(),
						
						}
							
						$.post({
							url: server_url + `gstMaster/addGstInfoDetails`,
						 	contentType: "application/json",
						 	headers: authHeader,
							data : JSON.stringify(add_form_data),
							success : function(response) {
								console.log("i am in success");
								console.log(response);
								if(response.status == "OK") {
									//location.reload(true);
							    	 $( "#success_block").empty();
									 $( "#success_block").show();
									 $( "#success_block").append('Form Submitted successfully !');
									 setTimeout(function(){ $( "#success_block").hide(); }, 3000);
								 setTimeout(function(){ window.location.href = contextPath + `/gstMaster`;}, 1000);
									
								}
							},
					        error: function (error) {
						 		console.log(error);
					    	if( error.responseJSON != undefined){
					    		
                             if(error.responseJSON.status == "DUPLICATE_ENTITY"){ //
									var message=error.responseJSON.errors.message
									console.log("temp--",message)
                             sameData(message,  "#error_block") //
                             } 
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