$(document).ready(function () {
	
	// get variable from url
	function GetURLParameter(){
	   return window.location.search.substring(1);
	}
	var creditNoteId = GetURLParameter();
	
	console.log("creditNoteId" + creditNoteId);
	
	 $.ajax({
		    type: 'GET',
		    url: server_url + `creditNote/getCreditNoteDetailsByCreditNoteID/${creditNoteId}`,
		    enctype: 'multipart/form-data',
		    /*headers: authHeader,*/
		    processData: false,
		    contentType: false,
		    data: null,
		    success: function (response) {
		    	
		    	console.log("I am in email page")
		    	console.log("re", response);
		      $('#totalAmount').text(response.payload.totalAmount);
		      $('#invoiceNo').text(response.payload.customerCreditNoteNo);
		     // $('#dueDate').text(response.payload.dueDate);
		      $('#amount').text(response.payload.totalAmount);
		     
		    },
		    error: function (error) {
		      console.log(error);
		      if (error.responseJSON != undefined) {
		    	  console.log("error");
		      } else {
		    	  console.log("error");
		      }
		    }
		  })
		  
		  
		  //merchant details

		    var companyId = "3ae997af0f";

		    $.ajax({
		        type: "GET",
		        url: server_url + `companyMaster/getCompanyDetailsByCompanyId/${companyId}`,
		        enctype: "multipart/form-data",
		        processData: false,
		        contentType: false,
		        data: null,
		        success: function (response) {
		            console.log("company master all", response);
				      $('#emailId').text(response.payload.emailId);
				      $('#contact1').text(response.payload.contactNo);
				      $('#location1').text(response.payload.companyAddress);
				    
		            
		        },
		        error: function (error) {
		            console.log(error);
		            if (error.responseJSON != undefined) {
		                console.log("error");
		            } else {
		                console.log("error");
		            }
		        },
		    });
		    
		    
		    //download invoice
	          $("#download").click(function (e) {
	              e.preventDefault();
	                var downloadPdf = server_url + `generateInvoiceAndCreditNote/generateCreditNote/${creditNoteId}`;
	                window.location.href = downloadPdf;
	                
	          });
	
})