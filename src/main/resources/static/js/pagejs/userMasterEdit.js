$(document).ready(function () {
	getRoleList("edit");
	
	var local = getUrlParameter("id");
	  
	
	$.ajax({
		    type: 'GET',
		    url: server_url + `user/getUserById/${local}`,
		//    enctype: 'multipart/form-data',
		    headers: authHeader,
		//    processData: false,
		 //   contentType: false,
		//   data: null,
		    success: function (response) {
		    	
		    	console.log("I am in editraw material")
		    	console.log("response", response);
		      
				$('#username').val(response.payload.username);	
			//	$('#password').val(response.payload.uom);
				$('#email').val(response.payload.email);
				$('#mobile').val(response.payload.mobileno);
				$('#editRole').val(response.payload.roleid);

				
				
		     
		    },
		    error: function (error) {
		      console.log(error);
		      ajaxerrormsg(error);
		    }
		  })
	
	
})	

$(document).on("click", "#editUser", function (e) {		

	
		/*email;//
		private String mobilenumber;
		private String role;
		private String password;
		private String status;*/
	
	
e.preventDefault();
	if(NotAllowedNullVal($("#username"), "User Name", "#error_block"))
   		//if(NotAllowedNullVal($("#password"), "Password", "#error_block"))
	if(NotAllowedNullVal($("#email"), "Email", "#error_block"))
		if(NotAllowedNullVal($("#mobile"), "Mobile Number", "#error_block"))
			if(SelectBoxNotAllowedNullVal($('#editRole'),"Role","#error_block"))
       		{
		       console.log("I am at add form data")
		       var add_form_data={
			        "email": $('#email').val(),
			        "mobilenumber": $('#mobile').val(),
			        "role": $('#editRole').val(),
					"username":$('#username').val(),
					//"password":$('#password').val(),
		       }
        
		        console.log(add_form_data);
		           
		       $.post({
                   url: server_url + `user/editUserProfile`,
                   contentType: "application/json",
                   headers: authHeader,
                   data : JSON.stringify(add_form_data),
                   success : function(response) {
					
                       console.log("======response=====",response);
                    
                       if(response.status == "OK") {
					    	ajaxsuccessmsg('Form Submitted successfully !');
						 	setTimeout(function(){ window.location.href =contextPath+ `userMaster`;}, 1000);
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
   function getRoleList(divId){
   		
   	$.ajax({
   	    type: 'GET',
   	    url: server_url + "role/get",
   	    enctype: 'application/json',
   	    headers: authHeader,
   	    processData: false,
   	    contentType: false,
   	    data: null,
   	    success: function (response) {
   	
   			console.log("==========response=====",response)
   			
				$("#"+divId+"Role").empty();			
				$("#"+divId+"Role").append('<option value=' + 0+ '>  - Select Role - </option>');
								
				$.each(response.payload, function( index, value ){
								
					$("#"+divId+"Role").append('<option value="'+ value.id + '">'+ value.name+' </option>');
				
			    });
   				
   			},
   			error: function (error) {
   	             console.log(error);
   		   		 ajaxerrormsg(error)
   	        },	
   		});
   } 