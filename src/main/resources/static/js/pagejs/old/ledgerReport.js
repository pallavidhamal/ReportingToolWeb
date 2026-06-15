$(document).ready(function () {
	  
	// setting date on input type date
	var yesterdayDate = new Date();
	yesterdayDate.setDate(yesterdayDate.getDate() - 0);
	var sevenDate = new Date();
	sevenDate.setDate(sevenDate.getDate() - 6);
	
	var dateFormat =  yesterdayDate.getFullYear() + '-' + ("0" + (yesterdayDate.getMonth() + 1)).slice(-2) + '-' + ("0" + yesterdayDate.getDate()).slice(-2);
	var dateFormatSeven =  sevenDate.getFullYear() + '-' + ("0" + (sevenDate.getMonth() + 1)).slice(-2) + '-' + ("0" + sevenDate.getDate()).slice(-2);
	
	$('#customerDropdown').append(`<option value="Select">Select</option>`);
	$('#customerStartDate').val(dateFormatSeven);
	$('#customerEndDate').val(dateFormat);
	
	 // customer dropdown from api
	 $.ajax({
		    type: 'GET',
		    url: server_url + 'customerMaster/getAllCustomerInfoDetails',
		    enctype: 'multipart/form-data',
		    headers: authHeader,
		    processData: false,
		    contentType: false,
		    data: null,
		    success: function (response) {
		      console.log(response);
		      for ( i = 0; i < response.payload.length; ++i ) {
		          $('#customerDropdown').append(`
		              <option value=${response.payload[i].customerId}>${response.payload[i].companyName}</option>
		          `   
		        );
		      }
		     
		    },
		    error: function (error) {
		      console.log(error);
		    }
	 })
	 
	 // filter submit
	 $('#ledgerFilterSubmit').on('click', function(){
		 loadLedger($('#customerDropdown').val(), $('#customerStartDate').val(), $('#customerEndDate').val());
	 })
	 
	 
	  
	 // loading datatable function
	 function loadLedger(customer, sDate, eDate){
	      		var form_data={
	    		  	"customerID": customer,
	    		    "startDate": sDate,
	    		    "endDate": eDate
	    		}
	    		console.log(form_data);
	      		
	      		// ledger datatable api
	    		$.post({
	    			url: server_url + "reports/generateLedgerReportByCustomerIDAndDateRange",
	    		 	contentType: "application/json",
	    		 	headers: authHeader,
	    			data : JSON.stringify(form_data),
	    			success : function(response) {
	    				console.log("Calling",response);
	    				var orderTable = $('#ledgerReport').DataTable({
	    					"destroy": true,
	    				    "data": response.payload,
	    				    "dom": 'lBfrtip',
	    				    "buttons": [{
	    				           extend: 'excel',
	    				           filename: 'ledgerReport',
	    				           title: '',
	    				           text: 'Export to Excel',
	    				           titleAttr: 'Export to Excel',
	    				           exportOptions: {
	    				        	   //columns: ':not(:last-child)'
	    				           }
	    				         },
	    				       ],
	    				    columns: [
	    				    	{ data: 'invoiceNo' },
	    				    	{ data: 'ledgerName' },
	    				    	{ data: 'invoiceDate' },
	    				        {
	    				            data: 'amount',
	    				            render: function(data, type, row) {
	    				            	
	    				            	//console.log("transactionType"+ row.transactionType);
	    				                if (row.transactionType == 'Credit') {
	    				                    return data ? "+" + data : "";
	    				                } else if (row.transactionType == 'Debit') {
	    				                    return data ? "-" + data : "";
	    				                } else {
	    				                    return "0";
	    				                }
	    				            }
	    				        },

	    				    ],
	    				});	
	    			},
	    	        error: function (error) {
	    		 		console.log(error);
	    		}
	    	});
		
	 }
	 
	 
	
})