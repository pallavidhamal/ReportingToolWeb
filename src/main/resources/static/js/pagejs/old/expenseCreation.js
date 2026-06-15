$(document).ready(function () {
			
	console.log("expense creatoin loaded");
		
	$.ajax({
	    type: 'GET',
	    url: server_url + "expense/getAllExpenseList",
	    enctype: 'multipart/form-data',
	    headers: authHeader,
	    processData: false,
	    contentType: false,
	    data: null,
	    success: function (response) {
	    console.log(response)	      
	      var orderTable = $('#expenseCreation').DataTable({
				"destroy": true,
			    "data": response.payload,
			    "dom": 'lBfrtip',
			    "buttons": [{
			           extend: 'excel',
			           filename: 'expenseCreation',
			           title: '',
			           text: 'Export to Excel',
			           titleAttr: 'Export to Excel',
			           exportOptions: {
			        	   columns: ':not(:last-child)'
			           }
			         },
			       ],
			    columns: [
			        { data: 'expenseDate' },
			        { data: 'referenceNo' },
			        { 
			        	data: null,
			        	render: function (data,type,row) {
		    				var action = `<span>${data.vendorInfo.vendorFirstName}</span> <span>${data.vendorInfo.vendorLastName}</span>`;
			    			return action;
			    		}
			        },
/*			        { data: '' },
			        { data: '' },*/
			        { data: 'totalAmount' },
			         { 
			        	data: null,
			        	render: function (data,type,row) {
			    			var id = data.expenseID;
		    				var action = `<a class="details-btn editExpensebtn" id=${id}>Edit</a> <a class="details-btn deleteExpensebtn delete-btn mt-4" id=${id}>Delete</a>`;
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
	  
      $("#expenseCreation").on('click',".editExpensebtn", function(){
    	  console.log("edit Click");
	  		var editId = $(this).attr('id');
	  		console.log("--"+ editId);
	  		//alert("editId "+editId)
	  		//localStorage.setItem("dataId", editId);
	  		
	  		//window.location.href =  contextPath + `/expenseCreationEdit`;
	  		window.location.href = contextPathUrl+ `/expenseCreationEdit?id=`+editId;
	          
	      });
	
    var deleteId 
    //DELETE MODAL
    $("#expenseCreation").on('click',".deleteExpensebtn", function(){
 	 //$(".deleteExpensebtn").click(function(){
 		console.log("you are in delete");
 		deleteId = $(this).attr('id');
 		
 		console.log("delete  Id--- " +deleteId );
 		
        $("#delExpense").modal('show');
        
     });
    
 	// Delete api call
 	$("#ExpenseDel").on("click", function(e){
 		
	  	console.log("delete  Id " +deleteId );
	  	$.ajax({
		    type: 'GET',
		    url: server_url + `expense/deleteExpenseByExpenseID/${deleteId}`,
		    enctype: 'multipart/form-data',
		    headers: authHeader,
		    processData: false,
		    contentType: false,
		    data: null,
		    success: function (response) {
		    	alert("hello")
		    	console.log("API CALLING OF DELETE")
		    				 $( "#success_block").empty();
							 $( "#success_block").show();
							 $( "#success_block").append('Expense Deleted!');
							 setTimeout(function(){ $( "#success_block").hide(); }, 3000);
						setTimeout(function(){ location.reload(true);}, 500);
		    },
		    error: function (error) {
		      console.log(error);
		    }
		  })
      })
 	 

      

	 	
})