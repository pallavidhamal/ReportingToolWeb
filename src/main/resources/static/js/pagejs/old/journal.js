$(document).ready(function () {
	
	var local =  getUrlParameter("inv"); 
	
	console.log(local)
	
		$.ajax({
	    type: 'GET',
	    url: server_url + `reports/getLedgerEntriesByinvoiceId/${local}`,
	    enctype: 'multipart/form-data',
	    headers: authHeader,
	    processData: false,
	    contentType: false,
	    data: null,
	    success: function (response) {
	    	console.log(response);
	      var orderTable = $('#ledgerEntries').DataTable({
				"destroy": true,
			    "data": response.payload,
			    "dom": 'lBfrtip',
			    "buttons": [{
			           extend: 'excel',
			           filename: 'ledgerEntries',
			           title: '',
			           text: 'Export to Excel',
			           titleAttr: 'Export to Excel',
			           exportOptions: {
			        	   columns: ':not(:last-child)'
			           },
			         },
			       ],
			    columns: [
			    	{ data: 'invoiceNo' },
			        { data: 'ledgerName' },
			        {
			            data: 'amount',
			            render: function(data, type, row) {
			            	
			            	//console.log("transactionType"+ row.transactionType);
			                if (row.transactionType == 'Credit') {
			                    return data ? "Credit " + data : "";
			                } else if (row.transactionType == 'Debit') {
			                    return data ? "Debit " + data : "";
			                } else {
			                    return "";
			                }
			            }
			        },

			    ],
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