$(document).ready(function () {
	
	// get variable from url
	function GetURLParameter(){
	   return window.location.search.substring(1);
	}
	var invoiceId = GetURLParameter();
	
	console.log("invoiceId" + invoiceId);
	
	 $.ajax({
		    type: 'GET',
		    url: server_url + `customerService/getCustomerInvoiceListByInvoiceID/${invoiceId}`,
		    enctype: 'multipart/form-data',
		    /*headers: authHeader,*/
		    processData: false,
		    contentType: false,
		    data: null,
		    success: function (response) {
		    	
		    	console.log("I am in email page")
		    	console.log("re", response);
		      $('#totalAmount').text(response.payload.totalAmount);
		      $('#invoiceNo').text(response.payload.invoiceNo);
		      $('#dueDate').text(response.payload.dueDate);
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
		  

          $("#download").click(function (e) {
              e.preventDefault();
                var downloadPdf = server_url + `generateInvoiceAndCreditNote/generateInvoice/${invoiceId}`;
                window.location.href = downloadPdf;
                
          });
          
          
/*          $("#viewInvoice1").click(function (e) {
              e.preventDefault();
              
                //var downloadPdf = server_url + `generateInvoiceAndCreditNote/generateInvoice/${invoiceId}`;
                window.open("http://localhost:8081/InvoicingApi/api/v1/generateInvoiceAndCreditNote/generateInvoice/0d84f1c480", '_blank',  rel="noopener noreferrer").focus();
                
          });*/
          
          
          
          $("#viewInvoice1").click(function (e) {
        	  
        	  
        	 // console.log("====================================", "http://localhost:8081/InvoicingApi/api/v1/generateInvoiceAndCreditNote/generateInvoice/0d84f1c480");
        	  
        	//  window.open("http://localhost:8081/InvoicingApi/api/v1/generateInvoiceAndCreditNote/generateInvoice/0d84f1c480",'_blank')
        	  
        	  $.ajax({
				    type: 'GET',
				    url: "http://localhost:8081/InvoicingApi/api/v1/generateInvoiceAndCreditNote/generateInvoice/0d84f1c480",
				    success: function (response) {
				    	console.log(response);
				    	
				    	var pdf_doc = pdfjsLib.getDocument({ data: response });
				    	console.log(pdf_doc);
				    	window.open(pdf_doc,'_blank');
				    	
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
				/*$.ajax({
				    type: 'GET',
				    url: server_url + `generateInvoiceAndCreditNote/generateInvoice/${invoiceId}`,
				   // url: 'http://localhost:8081/InvoicingApi/api/v1/generateInvoiceAndCreditNote/generateInvoice/0d84f1c480',
				    enctype: 'multipart/form-data',
				    processData: false,
				    contentType: 'application/pdf',
				    data: null,
				    //responseType: 'arraybuffer', 
				    success: function (response) {
				    	
				    	console.log("I am in view invoice")
				    	console.log("re", response);
				    	
//				    	var downloadLink = document.createElement("a");
//				    	downloadLink.href = response;
//				    	window.open(downloadLink.href,'_blank');
				    	
				  //  	let file = new Blob(response, { type: 'application/pdf' });
			             // var fileURL = response.createObjectURL;
			              window.open("http://localhost:8081/InvoicingApi/api/v1/generateInvoiceAndCreditNote/generateInvoice/0d84f1c480",'_blank');
//				    	
//				    	var base64Str = Buffer.from(response).toString('base64');
//				    	  base64.base64Decode(base64Str, "file.pdf");
//				    	  console.log("base64Str", base64Str);
				    	
				    },
				    error: function (error) {
				      console.log(error);
				      if (error.responseJSON != undefined) {
				    	  console.log("error");
				      } else {
				    	  console.log("error");
				      }
				    }
				  })*/
          });

        

		  


		  
		  


	
	
	
})