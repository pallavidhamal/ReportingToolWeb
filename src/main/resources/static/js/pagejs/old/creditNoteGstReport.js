$(document).ready(function () {
	
	// setting date on input type date
	var yesterdayDate = new Date();
	yesterdayDate.setDate(yesterdayDate.getDate() - 0);
	var sevenDate = new Date();
	sevenDate.setDate(sevenDate.getDate() - 6);
	
	var dateFormat =  yesterdayDate.getFullYear() + '-' + ("0" + (yesterdayDate.getMonth() + 1)).slice(-2) + '-' + ("0" + yesterdayDate.getDate()).slice(-2);
	var dateFormatSeven =  sevenDate.getFullYear() + '-' + ("0" + (sevenDate.getMonth() + 1)).slice(-2) + '-' + ("0" + sevenDate.getDate()).slice(-2);

	$('#customerStartDate').val(dateFormatSeven);
	$('#customerEndDate').val(dateFormat);
	 
	loadInvoice($('#customerStartDate').val(), $('#customerEndDate').val());
	 
	 // filter submit
	 $('#invoiceFilterSubmit').on('click', function(){
		 loadInvoice($('#customerStartDate').val(), $('#customerEndDate').val());
	 })

		  
	 // loading datatable function
	 function loadInvoice(sDate, eDate){
	      		var form_data={
	    		    "startDate": sDate,
	    		    "endDate": eDate
	    		}
	    		console.log(form_data);
	      		
	      		// Invoice datatable api
	    		$.post({
	    			url: server_url + "reports/generateGSTReportForCreditNoteByDateRange",
	    		 	contentType: "application/json",
	    		 	headers: authHeader,
	    			data : JSON.stringify(form_data),
	    			success : function(response) {
	    				console.log("Calling",response);
	    				// total gst values data from api response
	    				let creditNoteTotalGstAmount = parseFloat(response.respData.creditNoteTotalGstAmount).toFixed(2);
	    				let creditNoteTotalCgstAmount = parseFloat(response.respData.creditNoteTotalCgstAmount).toFixed(2);
	    				let creditNoteTotalSgstAmount = parseFloat(response.respData.creditNoteTotalSgstAmount).toFixed(2);
	    				let creditNoteTotalIgstAmount = parseFloat(response.respData.creditNoteTotalIgstAmount).toFixed(2);
	    				$('#creditNoteTotalGstAmount').text(creditNoteTotalGstAmount);
	    				$('#creditNoteTotalCgstAmount').text(creditNoteTotalCgstAmount);
	    				$('#creditNoteTotalSgstAmount').text(creditNoteTotalSgstAmount);
	    				$('#creditNoteTotalIgstAmount').text(creditNoteTotalIgstAmount);
	    				
	    				// table data from api response
	    				var orderTable = $('#creditNoteGstReport').DataTable({
	    					"destroy": true,
	    				    "data": response.payload,
	    				    "dom": 'lBfrtip',
	    				    "buttons": [{
	    				           extend: 'excel',
	    				           filename: 'creditNoteGstReport',
	    				           title: '',
	    				           text: 'Export to Excel',
	    				           titleAttr: 'Export to Excel',
	    				           exportOptions: {
	    				        	   //columns: ':not(:last-child)'
	    				           }
	    				         },
	    				       ],
	    				    columns: [
	    				    	{ data: 'customerName' },
	    				        { data: 'customerContactNo' },
	    				        { data: 'customerEmailID' },
	    				        { data: 'creditNoteNo' },
	    				        { data: 'creditNoteDate' },
	    				        { data: 'creditsRemaining' },
	    				        { data: 'cgstAmount' },
	    				        { data: 'igstAmount' },
	    				    ],
	    				});	
	    			},
	    	        error: function (error) {
	    		 		console.log(error);
	    		}
	    	});
		
	 }
	
	 	
})