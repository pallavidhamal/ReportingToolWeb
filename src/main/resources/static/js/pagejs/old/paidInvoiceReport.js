$(document).ready(function () {
	
	// setting date on input type date
	var yesterdayDate = new Date();
	yesterdayDate.setDate(yesterdayDate.getDate() - 0);
	var sevenDate = new Date();
	sevenDate.setDate(sevenDate.getDate() - 6);
	
	var dateFormat =  yesterdayDate.getFullYear() + '-' + ("0" + (yesterdayDate.getMonth() + 1)).slice(-2) + '-' + ("0" + yesterdayDate.getDate()).slice(-2);
	var dateFormatSeven =  sevenDate.getFullYear() + '-' + ("0" + (sevenDate.getMonth() + 1)).slice(-2) + '-' + ("0" + sevenDate.getDate()).slice(-2);
	
	$('#customerDropdown').append(`<option value="All">All</option>`);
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
		      loadInvoice($('#invoiceType').val(), $('#customerDropdown').val(), $('#customerStartDate').val(), $('#customerEndDate').val());
		    },
		    error: function (error) {
		      console.log(error);
		    }
	 })
	 
	 
	 // filter submit
	 $('#invoiceFilterSubmit').on('click', function(){
		 loadInvoice($('#invoiceType').val(), $('#customerDropdown').val(), $('#customerStartDate').val(), $('#customerEndDate').val());
	 })

		  
	 // loading datatable function
	 function loadInvoice(type, customer, sDate, eDate){
	      		var form_data={
	    		  	"customerID": customer,
	    		  	"amountPendingFlag": type,
	    		    "startDate": sDate,
	    		    "endDate": eDate
	    		}
	    		console.log(form_data);
	      		
	      		// Invoice datatable api
	    		$.post({
	    			url: server_url + "reports/generateReportForInvoicePendingAndPaidAmountByDateRange",
	    		 	contentType: "application/json",
	    		 	headers: authHeader,
	    			data : JSON.stringify(form_data),
	    			success : function(response) {
	    				console.log("Calling",response);
	    				var orderTable = $('#paidInvoiceReport').DataTable({
	    					"destroy": true,
	    				    "data": response.payload,
	    				    "dom": 'lBfrtip',
	    				    "buttons": [{
	    				           extend: 'excel',
	    				           filename: 'paidInvoiceReport',
	    				           title: '',
	    				           text: 'Export to Excel',
	    				           titleAttr: 'Export to Excel',
	    				           exportOptions: {
	    				        	   //columns: ':not(:last-child)'
	    				           }
	    				         },
	    				       ],
	    				    columns: [
	    				        { data: 'customerCompanyName' },
	    				        { data: 'customerInvoiceNo' },
	    				        { data: 'invoiceDate' },
	    				        { data: 'gstnumber' },
	    				        { data: 'subtotal' },
	    				        { data: 'cgstamount' },
	    				        { data: 'sgstamount' },
	    				        { data: 'igstamount' },
	    				        { data: 'customerInvoiceAmount' },
	    				        { data: 'amountPendingFlag' },
	    				       
	    				         /*{ 
	    				        	data: null,
	    				        	render: function (data,type,row) {
	    				    			var id = data.customerId
	    				    			;
	    			    				var action = `<a class="details-btn editCustomerbtn" id=${id}>Edit</a>`;
	    				    				return action;
	    				    		}
	    				        },*/
	    				    ],
	    				});	
	    			},
	    	        error: function (error) {
	    		 		console.log(error);
	    		}
	    	});
		
	 }
	
	 	
})