$(document).ready(function () {
	
	 var local = getUrlParameter("id");
	
	 $.ajax({
		    type: 'GET',
		    url: server_url + `serviceMaster/getServiceInfoByServiceID/${local}`,
		    enctype: 'multipart/form-data',
		    headers: authHeader,
		    processData: false,
		    contentType: false,
		    data: null,
		    success: function (response) {
		    	
		    	console.log("I am in edit Service")
		    	console.log("response", response);
		      $('#editServiceName').val(response.payload.serviceName);		     
		      $('#serviceId').val(response.payload.serviceID);
		     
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
		  
	 	$("#editService").on("submit", function(e){
		e.preventDefault();
		if(NotAllowedNullVal($("#editServiceName"), "Service Name", "#error_block"))
		
		
		{
						
						var edit_form_data={
								
								"serviceName": $('#editServiceName').val(),
								"serviceID": $('#serviceId').val()
								
								
						}
						$.post({
							url: server_url + `serviceMaster/updateServiceInfo`,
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
								 setTimeout(function(){ window.location.href = contextPath + `/serviceMaster`;}, 1000);
									
								}
							},
					        error: function (error) {
						 		console.log(error);
					    	if( error.responseJSON != undefined){
								errmssge=error.responseJSON.status;	
								console.log("Error responseJSON", error.responseJSON);
								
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