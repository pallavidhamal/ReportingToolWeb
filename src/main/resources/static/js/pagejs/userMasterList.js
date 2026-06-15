 var deleteId ;
$(document).ready(function () {
			
	$.ajax({
	    type: 'GET',
	    url: server_url + "user/get",
	  //  enctype: 'multipart/form-data',
	    headers: authHeader,
	    processData: false,
	    contentType: false,
	    data: null,
	    success: function (response) {
	    console.log(response)	      
	      
	      var orderTable = $('#ProductCategoryMaster').DataTable({
				destroy: true,
			    data: response.payload,
			    responsive: true,
                dom: 'QBiflrtp',
     /*           buttons: [
                    {
                        extend: 'excelHtml5', text: 'Export data to Excel',
                    }
                ],
				*/
				buttons: [
						{extend : 'excel',
						exportOptions: {
				                			columns: [0,1,2]
				        		    	}	
						} ,
					
					 	{extend : 'print'}
					],
				
				
				
				
				
		       /* layout: {
			        topStart: {
			            //buttons: ['copy', 'excel', 'pdf', 'colvis']
			            buttons: ['excel', 'colvis']
			        }
			    },*/
				columnDefs: [{
				    "targets": '_all',
				    "defaultContent": ""
				}],		    
			    columns: [
					{ data: 'username' },
			    	{ data: 'mobileno'},
			        { data: 'rolename' },
			        { data: null,
			          render: function (data,type,row) {
			    		var id = data.userId;
		    			var action = `<a class="badge bg-theme-bg-1 text-white text-[12px] editUserbtn" id=${id}>Edit</a> ` 
		    					+` <a class="badge bg-theme-bg-3 text-white text-[12px] resetUserPasswordbtn" id=${id}>ResetPassword</a> `
		    					+` <a class="badge bg-theme-bg-2 text-white text-[12px] mx-2 delete-button" id=${id}>`+data.status+`</a>`;
			    			return action;
			    		}
			        },
				   
			    ],
			});
		    
	    },
	    error: function (error) {
	      console.log(error)
	      ajaxerrormsg(error);
	      
	    }
	  })
  });
  
  
  $(document).on("click", ".editUserbtn", function () {
  	
      var editId = $(this).attr("id");
   	//   localStorage.setItem("dataId", editId);
    	//  window.location.href = contextPath + `/editExpenseCategory`;
  	window.location.href = contextPath+ `editUserMaster?id=`+editId;
  });
  $(document).on("click", ".resetUserPasswordbtn", function () {
  	
      var editId = $(this).attr("id");
   	//   localStorage.setItem("dataId", editId);
    	//  window.location.href = contextPath + `/editExpenseCategory`;
  	window.location.href = contextPath+ `userResetPassword?id=`+editId;
  });  
  
  $(document).on("click", ".delete-button", function () {
      	
  	var deleteId = $(this).attr('id');
  	console.log("deleteId"+deleteId);
      	
      swal({
  	    text: "Are you sure, please confirm?",
  	    buttons: [
  	     'Cancel',
  	      'Ok'
  		],
  	  }).then(function (isConfirm) {
  			if(isConfirm){
  	    	
  				$.ajax({
  					url: server_url + `user/deleteUserProfile/${deleteId}`,
  				 	contentType: "application/json",
  				 	type:'GET',
  				 	headers: authHeader,
  					data :null,
  					success : function(response) {
  						console.log("i am in success");					
  						console.log("response" ,response);
  						
  						if(response.status == "OK") {
  							//location.reload(true);
  					    	 $( "#success_block").empty();
  							 $( "#success_block").show();
  							 $( "#success_block").append('User active/inactive Successfully !');
  						setTimeout(function(){ $("#success_block").hide(); }, 1000);
  							
  						}
  						setTimeout(function(){location.reload(true); }, 1000);
  					},
  			        error: function (error) {
  		       		 console.log(error);
     		   			 ajaxerrormsg(error)
  				}
  			});	
      	}
      })
   });