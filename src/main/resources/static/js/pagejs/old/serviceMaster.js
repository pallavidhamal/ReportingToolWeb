$(document).ready(function () {
	
	$.ajax({
	    type: 'GET',
	    url: server_url + "serviceMaster/getAllServiceInfo",
	    enctype: 'multipart/form-data',
	    headers: authHeader,
	    processData: false,
	    contentType: false,
	    data: null,
	    success: function (response) {	      
	      var orderTable = $('#serviceMaster').DataTable({
				"destroy": true,
			    "data": response.payload,
			    "dom": 'lBfrtip',
			    "buttons": [{
			           extend: 'excel',
			           filename: 'serviceMaster',
			           title: '',
			           text: 'Export to Excel',
			           titleAttr: 'Export to Excel',
			           exportOptions: {
			        	   columns: ':not(:last-child)'
			           }
			         },
			       ],
			    columns: [
			        { data: 'serviceName' },
				 
			        { 
			        	data: null,
			        	render: function (data,type,row) {
			    			var id = data.serviceID;
		    				var action = `<a class="details-btn editServicebtn" id=${id}>Edit</a> <a class="details-btn deleteServicebtn" id=${id}>Delete</a>`;
			    				return action;
			    		}
			        },
			    ],
			});
	      
	     // $(".editServicebtn").click(function(){
	  	$("#serviceMaster").on('click',".editServicebtn", function(){ 	  
		  		var editId = $(this).attr('id');
		  	//	localStorage.setItem("dataId", editId);
		  		
		  		//window.location.href = contextPath + `/editService`;
	        	window.location.href = contextPathUrl+ `/editService?id=`+editId;
		  		
		          
		      });
	      
	      
	      var deleteId 
	    //DELETE MODAL
	 	// $(".deleteServicebtn").click(function(){
		 $("#serviceMaster").on('click',".deleteServicebtn", function(){ 
	 		console.log("you are in delete");
	 		deleteId = $(this).attr('id');
	 		
	 		console.log("delete  Id--- " +deleteId );
	 		
	        $("#delService").modal('show');
	        
	     });
	 	 

	 		 	 
	 	// Delete api call
	 	$("#delServiceBtn").on("click", function(e){
	 		
		  	console.log("delete  Id " +deleteId );
		  	$.ajax({
			    type: 'GET',
			    url: server_url + `serviceMaster/deleteServiceInfo/${deleteId}`,
			    enctype: 'multipart/form-data',
			    headers: authHeader,
			    processData: false,
			    contentType: false,
			    data: null,
			    success: function (response) {
			    	console.log("API CALLING OF DELETE")
		  		  	 $( "#success_block").empty();
					 $( "#success_block").show();
					 $( "#success_block").append('Service Deleted!');
					 setTimeout(function(){ $( "#success_block").hide(); }, 3000);
				setTimeout(function(){ location.reload(true);}, 500);
			    	
			    },
			    error: function (error) {
			      console.log(error);
			    }
			  })
	      })
	 	 

	      
	    },
	   
	    error: function (error) {
	      console.log(error)
	      if (error.responseJSON != undefined) {
	    	  console.log("error undefined");
	      } else {
	    	  console.log("Server Error! Please contact administrator");
	      }
	    }
	    
	  
	  })
	
})