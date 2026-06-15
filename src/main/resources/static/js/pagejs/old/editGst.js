$(document).ready(function () {
	
	//var local = localStorage.getItem("dataId");
	  var local = getUrlParameter("id");
	
	 $.ajax({
		    type: 'GET',
		    url: server_url + `gstMaster/getGstInfoDetailsByGstId/${local}`,
		    enctype: 'multipart/form-data',
		    headers: authHeader,
		    processData: false,
		    contentType: false,
		    data: null,
		    success: function (response) {
		    	
		    	console.log("I am in edit GST")
		    	console.log("re", response);
		      $('#editValue').val(response.payload.percentValue);
		      $('#editDesc').val(response.payload.description);
		      $('#gstId').val(response.payload.gstId);
		     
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
		  
	 	$("#editGST").on("submit", function(e){
		e.preventDefault();
		if(NotAllowedNullVal($("#editValue"), "% Value", "#error_block"))
		if(numberValidation1($("#editValue").val(), "% Value", "#error_block"))
		if(NotAllowedNullVal($("#editDesc"), "Description", "#error_block"))
		
		{
						
						var edit_form_data={
								
								"percentValue": $('#editValue').val(),
								"description": $('#editDesc').val(),
								"gstId": $('#gstId').val()
								
								
						}
						$.post({
							url: server_url + `gstMaster/updateGstInfoDetails`,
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
								 setTimeout(function(){ window.location.href = window.location.href = contextPath + `/gstMaster`;}, 1000);
									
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