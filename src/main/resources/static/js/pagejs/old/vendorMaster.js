 var deleteId ;
$(document).ready(function () {
			
	$.ajax({
	    type: 'GET',
	    url: server_url + "vendorMaster/getAllVendorList",
	    enctype: 'multipart/form-data',
	    headers: authHeader,
	    processData: false,
	    contentType: false,
	    data: null,
	    success: function (response) {
	    console.log(response)	      
	      var orderTable = $('#vendorMaster').DataTable({
				"destroy": true,
			    "data": response.payload,
			    "dom": 'lBfrtip',
			    "buttons": [{
			           extend: 'excel',
			           filename: 'vendorMaster',
			           title: '',
			           text: 'Export to Excel',
			           titleAttr: 'Export to Excel',
			           exportOptions: {
			        	   columns: ':not(:last-child)'
			           }
			         },
			       ],
			    columns: [
			    	{ "data": function (data, type, dataToSet) {
				        return data.vendorFirstName +" " +data.vendorLastName;
				    }},
			       /* { data: 'vendorFirstName' +'vendorLastName'  },*/
			        { data: 'gstRegistrationNo' },
			        { data: 'gstin' },
			        { data: 'vendorContactNo' },
			        { data: 'currencyName' },
			        { data: 'openingBalance' },
			       
			         { 
			        	data: null,
			        	render: function (data,type,row) {
			    			var id = data.vendorID
			    			;
		    				var action = `<a class="details-btn editVendorbtn" id=${id}>Edit</a> <a class="details-btn  delete-btn  mt-4 deleteVendorbtn " id=${id}>Delete</a>`;
			    				return action;
			    		}
			        },
				   
			    ],
			});
		    
	    },
	    error: function (error) {
	      console.log(error)
	      
	    }
	  })
		
			// edit button
			 //$(".editVendorbtn").click(function(){
	    $("#vendorMaster").on('click',".editVendorbtn", function(){
		  		var editId = $(this).attr('id');
		  //		localStorage.setItem("dataId", editId);
		  		
		  		window.location.href = contextPathUrl+ `/editVendor?id=`+editId;
		  		
		          
		      });
		         
		      //DELETE modal button , modal call
				//$(".deleteVendorbtn").click(function(){
		 $("#vendorMaster").on('click',".deleteVendorbtn", function(){ 
			      deleteId=$(this).attr('id');
				console.log("deleteID-"+ deleteId)
      			  $("#delVendor").modal('show');
      			  
   			});
   			
   				 	// Delete api call
 				$("#vendorDel").on("click", function(e){				 	 
				  	console.log("in click " +deleteId );
		 			 	$.ajax({
						    type: 'GET',
						    url: server_url + `vendorMaster/deleteVendorByVendorID/${deleteId}`,
						    enctype: 'multipart/form-data',
						    headers: authHeader,
						    processData: false,
		 				   contentType: false,
						    data: null,
		 			   success: function (response) {
		 	  		 	console.log(" DELETE API succeed")
			  		  	 $( "#success_block").empty();
						 $( "#success_block").show();
						 $( "#success_block").append('Vendor Deleted!');
						 setTimeout(function(){ $( "#success_block").hide(); }, 3000);
					setTimeout(function(){ location.reload(true);}, 500);
		    },	
			    error: function (error) {
			      console.log(error);
			    }
			  })
	      })
	 	
})