$(document).ready(function () {
	
	$.ajax({
	    type: 'GET',
	    url: server_url + "creditNote/getAllCreditNoteList",
	    enctype: 'multipart/form-data',
	    headers: authHeader,
	    processData: false,
	    contentType: false,
	    data: null,
	    success: function (response) {
	    	
	      var orderTable = $('#creditNoteMaster').DataTable({
				"destroy": true,
			    "data": response.payload,
			    "dom": 'lBfrtip',
			    "buttons": [{
			           extend: 'excel',
			           filename: 'creditNoteMaster',
			           title: '',
			           text: 'Export to Excel',
			           titleAttr: 'Export to Excel',
			           exportOptions: {
			        	   columns: ':not(:last-child)'
			           }
			         },
			       ],
			    columns: [
			        { data: 'customerCreditNoteNo' },
			        { data: 'customerCreditNoteDate' },
			        { data: 'customerCompanyName' },
			        { data: 'totalAmount' },
			        { data: 'creditsRemaining' },
			        { 
			        	data: null,
			        	render: function (data,type,row) {
			    			var id = data.creditNoteID;
			    			var custId= data.customerID;
			    			var creditNo= data.customerCreditNoteNo;
			    			
		    				var action = ` <a class="details-btn editCreditNotebtn" id=${id}>Edit</a> <a class="details-btn deleteCreditNotebtn" custId=${custId} creditNo=${creditNo}>Delete</a>`;
			    				return action;
			    		}
			        },
			    ],
			});
	      
	      $("#creditNoteMaster").on('click',".editCreditNotebtn", function(){
	    	  console.log("edit Click");
		  		var editId = $(this).attr('id');
		  		//alert("editId "+editId)
		  		//localStorage.setItem("dataId", editId);
		  		
		  		//window.location.href = contextPath + `/editCreditNote`;
		        window.location.href = contextPathUrl+ `/editCreditNote?id=`+editId;
		  		
		          
		      });
	      //localStorage.setItem("dataId", editId);
	      
	      
	      var deleteId 
	    //DELETE MODAL
	 	// $(".deleteCreditNotebtn").click(function(){
$("#creditNoteMaster").on('click',".deleteCreditNotebtn", function(){ 
	
	 		console.log("you are in delete");
	 		var custId = $(this).attr('custId');
	 		var creditNo = $(this).attr('creditNo');
	 		
	 		console.log("delete  Id--- " +custId );
	 		console.log("delete  Id--- " +creditNo );
	 		
	        $("#delCreditNote").modal('show');
	        
	    
	 	 

	 		 	 
	 	// Delete api call
	 	$("#delCreditBtn").on("click", function(e){
	 		
		  	console.log("custId " +custId );
		  	console.log("creditNo " +creditNo );
		  	
		  	$.ajax({
			    type: 'GET',
			    url: server_url + `creditNote/deleteCreditNoteByCustomerIDAndCreditNoteNo/${custId}/${creditNo}`,
			    enctype: 'multipart/form-data',
			    headers: authHeader,
			    processData: false,
			    contentType: false,
			    data: null,
			    success: function (response) {
			    	console.log("API CALLING OF DELETE")
			    		$( "#error_block").empty();
							 $( "#success_block").show();
							 $( "#success_block").append('Credit Note Deleted!');
							 setTimeout(function(){ $( "#success_block").hide(); }, 3000);
						setTimeout(function(){ location.reload(true);}, 500);
			    },
			    error: function (error) {
			      console.log(error);
			    }
			  })
	      })
	 	 
	 	 });
	      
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