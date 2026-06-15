var emailCnt=0;

$(document).ready(function () {

	
var now = new Date();
 
   // var day = ("0" + now.getDate()).slice(-2);
   var day="01";
    var month = ("0" + (now.getMonth() + 1)).slice(-2);
    var today = now.getFullYear()+"-"+(month)+"-"+(day) ;

    var month2 = ("0" + (now.getMonth() + 2)).slice(-2);
    var todate = now.getFullYear()+"-"+(month2)+"-"+(day) ;

	$('#purchaseFDate').val(today);	
	$('#purchaseTDate').val(todate);	
	
 	getPurchase($('#purchaseFDate').val(),$('#purchaseTDate').val());	
	
	
	
	
	
	
	
	
	
	
	
	
 
 });
 
  
  $('#purchaseTDate').change(function() {
    //	alert($("#purchaseFDate").val());
    //	alert($("#purchaseTDate").val());
    getPurchase($("#purchaseFDate").val(),$("#purchaseTDate").val());
 
});
  $('#purchaseFDate').change(function() {
    //	alert($("#purchaseFDate").val());
    //	alert($("#purchaseTDate").val());
    getPurchase($("#purchaseFDate").val(),$("#purchaseTDate").val());
 
});
	
	
  function getPurchase(fromdate,todate)
  {
	$.ajax({
    type: "GET",
    url: server_url + `sales/get/${fromdate}/${todate}`,
    
    enctype: "multipart/form-data",
    headers: authHeader,
    processData: false,
    contentType: false,
    data: null,
    success: function (response) {
      console.log(response);
      var orderTable = $("#purchaseTable").DataTable({
		
	/*	layout: {
        top1: 'searchPanes'
    },
    language: {
        searchPanes: {
            emptyPanes: 'There are no panes to display. :/'
        }
    },*/
		
        destroy: true,
        data: response.payload,
		responsive: true,
		        dom: 'QBiflrtp',
		        buttons: [
		            {
		                extend: 'excelHtml5', text: 'Export data to Excel',
		            //    title: "Sirius Delivery, IP Scan Task and Program Lead data from " + new Date().toISOString()
		                /*,
		                className: "btn",
		                exportOptions: { orthogonal: 'export' }	*/
		            }
		        ],
		       /* layout: {
			        topStart: {
			            //buttons: ['copy', 'excel', 'pdf', 'colvis']
			            buttons: ['excel', 'colvis']
			        }
			    },*/
				columnDefs: [{
				    "targets": '_all',
				    "defaultContent": ""
				}],
        columns: [
          { data: null,
          
          render:function(data,type,row) {
		            		console.log("po-id",data);
		            		var action ='<a class="btn01" href="viewSales?SoId='+data.id+'">'+data.soNo+'</a>';
		            		return action;
		            	}     
          
          },
          { data: "soDate" },
          { data: "customer" },
          { data: "totAmount" },
		  { data: "status" },
		  //{ data: "approvalsendDt" },
		 // { data: "approvalsendBy" },
		 // { data: "approvedDt" },
		 // { data: "approvedBy" },
		  {
            data: null,
            render: function (data, type, row) {
               var id = data.id;
			   var pstatus=data.status;
			   var action;
			   
			   //draft ,sendforapproval,approved,rejected,cancelled
			   if(pstatus!="Cancelled")
			   {
			   action=` <a class="badge bg-theme-bg-1 text-white text-[12px] edit" id=${id}>Edit</a> <a class="badge bg-theme-bg-1 text-white text-[12px] cancelSO" id=${id}>Cancel SO</a> `;
				}
			   
			   /*
			   if(pstatus=="Approved")
               action = `<a class="badge bg-theme-bg-1 text-white text-[12px] dwnPoPdf" id=${id}>PDF</a> <a class="badge bg-theme-bg-1 text-white text-[12px] pstatus=${pstatus}   sendEmail" id=${id}>Email</a> `;
			   else if((pstatus=="Draft")||(pstatus=="Rejected"))
			   action=`<a class="badge bg-theme-bg-1 text-white text-[12px] dwnPoPdf" id=${id}>PDF</a> <a class="badge bg-theme-bg-1 text-white text-[12px] edit" id=${id}>Edit</a> <a class="badge bg-theme-bg-1 text-white text-[12px] cancelPO" id=${id}>Cancel PO</a> `;
			   else if((pstatus=="Cancelled"))
				action="";
				else
			   action=`<a class="badge bg-theme-bg-1 text-white text-[12px] dwnPoPdf" id=${id}>PDF</a> <a class="badge bg-theme-bg-1 text-white text-[12px] cancelPO" id=${id}>Cancel PO</a> `;*/
			   
              return action;
            },
          },
		  
		  
		  
         // { data: "" },
          //  { data: "balance" },

         /* {
            data: null
           render: function (data, type, row) {
              var id = data.invoiceID;
              var Cid = data.customerID;
              var invoiceNum = data.invoiceNo;
              var payStatus = data.paymentStatus;
              var action = `<a class="details-btn invoiceEditwbtn" id=${id}>Edit</a> 
										 <a class="details-btn  delete-btn  mt-4 deleteInvoiceBtn " name=${invoiceNum}  id=${Cid}>Delete</a>
										 <a class="details-btn journalbtn" id=${id}>View Journal</a>	`;
              if (payStatus == "Payment Pending") {
                action += `<a class="details-btn   invoicePaymentbtn" id=${id}  >Payment	</a> `;
              }
              return action;
            },
          },*/
        ],
      });


    },
    error: function (error) {
      console.log(error);
      ajaxerrormsg(error);
    },
  });
	
	
	
  }
  
  
  
  $(document).on("click", ".dwnPoPdf", function () {

	var poid = $(this).attr('id');
    var downloadPdf = server_url + `generatefile/generatePO/${poid}`;
	window.location.href = downloadPdf;
	window.open($(this).attr("href"), "_blank");

 // window.location.href = contextPath+"listPurchase";
  
  });
  
  
  
  
  $(document).on("click", ".cancelPO", function () {

  var poid = $(this).attr('id');
    var downloadPdf = server_url + `purchase/cancelPO/${poid}`;
    
  });
  
  
  
  $(document).on("click", ".sendEmail", function () {

	if(emailCnt==0)
	{
		emailCnt++;
	
	
	
	var stats = $(this).attr('pstatus');
	
	var poid = $(this).attr('id');
  
	
	$.ajax({
		    type: 'GET',
		    url: server_url + 'email/sendPOEmail/'+poid,
		    enctype: 'multipart/form-data',
		    headers: authHeader,
		    processData: false,
		    contentType: false,
		    data: null,
		    success: function (response) {
		    
				
				  console.log("vendors",response);
				  
				  if(response==true)
				  	{	 
						 ajaxsuccessmsg( "Purchase Order Mail sent sucessfully.")
						
					}
	  				else
	  				{
						emailCnt=0;
						ajaxsuccessmsg( "Could not send Purchase Order Mail.")
					}
	
			  },
			  		    error: function (error) {
			  		      console.log(error);
						  emailCnt=0;
						  ajaxerrormsg(error)
						  
			  		    }
			  		  })
					  
	}		//if email count		  
					  
  });
  
  
  
  
  $(document).on("click", ".edit", function () {
  	
      var editId = $(this).attr("id");
   	//   localStorage.setItem("dataId", editId);
    	//  window.location.href = contextPath + `/editExpenseCategory`;
  	window.location.href = contextPath+ `editSales?SoId=`+editId;
  });
  
  

  $(document).on("click", ".cancelPO", function () {
	
	var poid = $(this).attr("id");
	
  	$.get({
  	   url:
  	     server_url +
  	     'purchase/updatePOStatus/'+poid+'/Cancelled',
  	   contentType: "application/json",
  	   headers: authHeader,
  	   //  data: JSON.stringify(add_form_data),
  	   data: null,
  	   success: function (response) {
  	     console.log("updatePOStatus", response);

  	     //console.log(response);
  	     if (response.status == "OK") {
  	       window.location.href = contextPath+"listPurchase";
  			//var invID = response.payload;
  		//	 alert(invID);

  	       
  	     }

  	   },
  	   error: function (error) {
  	     console.log(error);
  	     ajaxerrormsg(error);
  	   },
  	 });
  	
  	
  });
  
  
    
  $(document).on("click", ".cancelSO", function () {
      	
  	var deleteId = $(this).attr('id');
  	console.log("deleteId"+deleteId);
      	
      swal({
  	    text: "Are you sure, please confirm?",
  	    buttons: [
  	     'Cancel',
  	      'Ok'
  	    
  		],
  	  }).then(function (isConfirm) {
  			if(isConfirm){
  	    	
  				$.ajax({
  					url: server_url + `sales/updateSOStatus/${deleteId}/Cancelled`,
  				 	contentType: "application/json",
  				 	type:'GET',
  				 	headers: authHeader,
  					data :null,
  					success : function(response) {
  						console.log("i am in success");					
  						console.log("response" ,response);
  						
  						if(response.status == "OK") {
  							//location.reload(true);
  					    	 $( "#success_block").empty();
  							 $( "#success_block").show();
  							 $( "#success_block").append('Sales Order Cancelled Successfully !');
  						setTimeout(function(){ $("#success_block").hide(); }, 1000);
  							
  						}
  						setTimeout(function(){location.reload(true); }, 1000);
  					},
  			        error: function (error) {
  		            console.log(error);
  		       		 ajaxerrormsg(error);
  				}
  			});	
  	    }
      })
   });