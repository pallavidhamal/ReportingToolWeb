$(document).ready(function () {
	
	  var local = getUrlParameter("id");
	  
	  getUOMList("edit");

	
	 $.ajax({
		    type: 'GET',
		    url: server_url + `rawMaterial/get/${local}`,
		//    enctype: 'multipart/form-data',
		    headers: authHeader,
		//    processData: false,
		 //   contentType: false,
		//   data: null,
		    success: function (response) {
		    	
		    	console.log("I am in editraw material")
		    	console.log("response", response);
		      
				$('#editName').val(response.payload.name);	
				$('#editDesc').val(response.payload.uom);
				$('#editUom').val(response.payload.uomid);
				$('#editSafetyStock').val(response.payload.safetystock);
				
		     // $('#expenseCategoryId').val(response.payload.expenseCategoryID);
		     
		    },
		    error: function (error) {
		      console.log(error);
		      ajaxerrormsg(error);
		    }
		  })
		  
		  
		//EDIT API CALLING
		  
$(document).on("click", "#editRawMaterialSubmit", function (e) {		
		e.preventDefault();
		if(NotAllowedNullVal($("#editName"), "Name", "#error_block"))
		              if(NotAllowedNullVal($("#editDesc"), "Description", "#error_block"))
					if(SelectBoxNotAllowedNullVal($('#editUom'),"UOM","#error_block"))		
						if(NotAllowedNullVal($("#editSafetyStock"), "Safety Stcok", "#error_block"))	
						{
						
						var edit_form_data={
								
								"id":local,
								"descripton": $('#editDesc').val(),
		                         "name": $('#editName').val(),
		                         "uomid": $('#editUom').val(),
								 "safetystock":$('#editSafetyStock').val(),
								
						}
						//$.update({
							$.ajax({
								type :'PUT',
							url: server_url + `rawMaterial/update`,
						 	contentType: "application/json",
						 	headers: authHeader,
							data : JSON.stringify(edit_form_data),
							success : function(response) {
								console.log("edit", response);
								if(response.status == "OK") {
									//location.reload(true);
							    							 
								 ajaxsuccessmsg('Form Submitted successfully !');
								 setTimeout(function(){ window.location.href =contextPath+ `rmMaster`;}, 1000);
								 
								 
										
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

function getUOMList(divId){
	   		
	   	$.ajax({
	   	    type: 'GET',
	   	    url: server_url + "uom/allActive",
	   	    enctype: 'application/json',
	   	    headers: authHeader,
	   	    processData: false,
	   	    contentType: false,
	   	    data: null,
	   	    success: function (response) {
	   	
	   			console.log("==========response=====",response)
	   			
	   					$("#"+divId+"Uom").empty();			
	   					$("#"+divId+"Uom").append('<option value=' + 0+ '>  - Select uom - </option>');
	   									
	   					$.each(response.payload, function( index, value ){
	   									
	   					$("#"+divId+"Uom").append('<option value="'+ value.id + '">'+ value.name+' </option>');
	   					
	   				    });
	   				
	   			},
	   			error: function (error) {
	   	             console.log(error);
	   		   		 ajaxerrormsg(error);
   		   		 }
	   		});
	   	
	   } 
