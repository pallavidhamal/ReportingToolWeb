$(document).ready(function () {
	getUOMList("add");
})	

$(document).on("click", "#addRawMaterial", function (e) {		

e.preventDefault();
	if(NotAllowedNullVal($("#addName"), "Name", "#error_block"))
   		if(NotAllowedNullVal($("#addDesc"), "Description", "#error_block"))
			if(SelectBoxNotAllowedNullVal($('#addUom'),"UOM","#error_block"))
				if(NotAllowedNullVal($("#addSafetyStock"), "Safety Stcok", "#error_block"))	
       		{
		       console.log("I am at add form data")
		       var add_form_data={
			        "descripton": $('#addDesc').val(),
			        "name": $('#addName').val(),
			        "uomid": $('#addUom').val(),
					
					"safetystock":$('#addSafetyStock').val(),
					
		      	 // "status" : "ACTIVE"
		       }
        
		        console.log(add_form_data);
		           
		       $.post({
                   url: server_url + `rawMaterial/add`,
                   contentType: "application/json",
                   headers: authHeader,
                   data : JSON.stringify(add_form_data),
                   success : function(response) {
					
                       console.log("======response=====",response);
                    
                       if(response.status == "OK") {
                           //location.reload(true);
                          

							// SUBMIT MESSAGE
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
       
       
       
	   
	   
	   
	   //get StationType list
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
   		   		 ajaxerrormsg(error)
   	        },	
   		});
   } 