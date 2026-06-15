var emailCnt=0;

$(document).ready(function () {



function formatDDMMYYYY(date) {
  const dd = String(date.getDate()).padStart(2, '0');
  const mm = String(date.getMonth() + 1).padStart(2, '0'); // 0-based
  const yyyy = date.getFullYear();

  return `${yyyy}-${mm}-${dd}`;
}

const today = new Date();

// current 

const nextMonthDate1 = new Date(today);
nextMonthDate1.setMonth(today.getMonth() + 1);
const currentDate = formatDDMMYYYY(today);

// next month (auto year rollover)
const nextMonthDate = new Date(today);
nextMonthDate.setMonth(today.getMonth() + 1);
const nextDate = formatDDMMYYYY(nextMonthDate);

// previous month (auto year rollover)
const previousMonthDate = new Date(today);
previousMonthDate.setMonth(today.getMonth() - 1);
const previousDate = formatDDMMYYYY(previousMonthDate);


console.log({
  currentDate,
  previousDate
});



	
	var now = new Date();
 
   // var day = ("0" + now.getDate()).slice(-2);
   var day="01";
    var month = ("0" + (now.getMonth() + 1)).slice(-2);
    var today1 = now.getFullYear()+"-"+(month)+"-"+(day) ;

    var month2 = ("0" + (now.getMonth() + 2)).slice(-2);
    var todate = now.getFullYear()+"-"+(month2)+"-"+(day) ;

	$('#purchaseFDate').val(previousDate);	
	$('#purchaseTDate').val(currentDate);	
	
 	getPurchase($('#purchaseFDate').val(),$('#purchaseTDate').val());	
 
 });
 
  
  $('#purchaseTDate').change(function() {
    	//alert($("#purchaseFDate").val());
    	//alert($("#purchaseTDate").val());
    getPurchase($("#purchaseFDate").val(),$("#purchaseTDate").val());
 
});
  $('#purchaseFDate').change(function() {
    	//alert($("#purchaseFDate").val());
    	//alert($("#purchaseTDate").val());
    getPurchase($("#purchaseFDate").val(),$("#purchaseTDate").val());
 
});
	
	
  function getPurchase(fromdate,todate)
  {
	$.ajax({
    type: "GET",
    url: server_url + `purchase/get/${fromdate}/${todate}`,
    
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
		            		var action ='<a class="btn01" href="viewPurchase?PoId='+data.id+'">'+data.poNo+'</a>';
		            		return action;
		            	}     
          
          },
          { data: "poDate" },
          { data: "vendor" },
          { data: "poAmount" },
		  { data: "status" },
		  { data: "approvalsendDt" },
		  { data: "approvalsendBy" },
		  { data: "approvedDt" },
		  { data: "approvedBy" },
		  {
            data: null,
            render: function (data, type, row) {
               var id = data.id;
			   var pstatus=data.status;
			   var action;
			   
			   //draft ,sendforapproval,approved,rejected,cancelled
			   
			   if(pstatus=="Approved")
               action = `<a class="badge bg-theme-bg-1 text-white text-[12px] dwnPoPdf" id=${id}>PDF</a> <a class="badge bg-theme-bg-1 text-white text-[12px] pstatus=${pstatus}   sendEmail" id=${id}>Email</a> `;
			   else if((pstatus=="Draft")||(pstatus=="Rejected"))
			   action=`<a class="badge bg-theme-bg-1 text-white text-[12px] dwnPoPdf" id=${id}>PDF</a> <a class="badge bg-theme-bg-1 text-white text-[12px] edit" id=${id}>Edit</a> <a class="badge bg-theme-bg-1 text-white text-[12px] cancelPO" id=${id}>Cancel PO</a> `;
			   else if((pstatus=="Cancelled"))
				action="";
				else
			   action=`<a class="badge bg-theme-bg-1 text-white text-[12px] dwnPoPdf" id=${id}>PDF</a> <a class="badge bg-theme-bg-1 text-white text-[12px] cancelPO" id=${id}>Cancel PO</a> `;
			   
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
  
  
  
  
 /* $(document).on("click", ".cancelPO", function () {

  var poid = $(this).attr('id');
    var downloadPdf = server_url + `purchase/cancelPO/${poid}`;
    
  });
  */
  
  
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
  	window.location.href = contextPath+ `editPurchase?PoId=`+editId;
  });
  
  

  $(document).on("click", ".cancelPO", function () {
	
	var poid = $(this).attr("id");
	
	 swal({
  	    text: "Are you sure, please confirm?",
  	    buttons: [
  	     'Cancel',
  	      'Ok'
  		],
  	  }).then(function (isConfirm) {
  			if(isConfirm){
	
		  	$.get({
		  	   url: server_url +'purchase/updatePOStatus/'+poid+'/Cancelled',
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
	  	 }
  	})
  });
  
  
    
  

 /* $("#invoiceTable").on("click", ".invoicePaymentbtn", function () {
    $("#previewModal").modal({ backdrop: "static", keyboard: false });
    var payID = $(this).attr("id");
    console.log("payCustID-" + payID);

    $.ajax({
      type: "GET",
      url:
        server_url +
        `customerService/getCustomerInvoiceListByInvoiceID/${payID}`,
      enctype: "multipart/form-data",
      headers: authHeader,
      processData: false,
      contentType: false,
      data: null,
      success: function (response) {
        console.log("response", response);
        $("#payInvoiceTotal").val(response.payload.totalAmount);
        $("#payDeclaredTds").val(response.payload.invoiceTds);
        //	document.getElementById("checkbox").value = "True";
        $("#checkbox").attr("checked", true);
        var payment;
        var inNo = response.payload.invoiceNo;
        var custID = response.payload.customerID;
        //	console.log(inNo,custID)
        //	if(document.getElementById("checkbox").checked

        $("#paySubmit").on("click", function (e) {
          //console.log(inNo,custID)
          e.preventDefault();
          //if(NotAllowedNullVal($("#value"), "% Value", "#error_block"))
          //if(numberValidation1($("#value").val(), "% Value", "#error_block"))
          if (
            NotAllowedNullVal(
              $("#payActualTds"),
              "Actual TDS",
              "#error_block"
            )
          ) {
            var add_form_data = {
              customerID: custID,
              invoiceNo: inNo,
              actualTds: $("#payActualTds").val()
            };

            $.post({
              url:
                server_url +
                `customerService/updateCustomerInvoicePaymentStatus`,
              contentType: "application/json",
              headers: authHeader,
              data: JSON.stringify(add_form_data),
              success: function (response) {
                console.log("payment status succeed");
                console.log(response);
                if (response.status == "OK") {
                  //location.reload(true);
                  // SUBMIT MESSAGE
                  $("#success_block").empty();
                  $("#success_block").show();
                  $("#success_block").append(
                    "Invoice Payment Status Updated !"
                  );
                  setTimeout(function () {
                    $("#success_block").hide();
                  }, 3000);
                  setTimeout(function () {
                    window.location.href = contextPath + `/invoice`;
                  }, 1000);
                }
              },
              error: function (error) {
                console.log(error);
                if (error.responseJSON != undefined) {
                  errmssge = error.responseJSON.status;
                  console.log("Error responseJSON", error.responseJSON);
                } else {
                  console.log("Error !!!");
                }
              },
            });
          }
        });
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
  });

  $("#invoiceTable").on("click", ".invoiceEditwbtn", function () {
    var editInvoiceId = $(this).attr("id");
    localStorage.setItem("dataId", editInvoiceId);
    console.log("edit id-" + editInvoiceId);

    window.location.href = contextPath + `/editInvoice`;
  });

  $("#invoiceTable").on("click", ".deleteInvoiceBtn", function () {
    var deletID = $(this).attr("id");
    var inID = $(this).attr("name");
    console.log("deletID " + deletID);
    console.log("deletID " + inID);

    $("#delInvoice").modal("show");

    $("#invoiceDel").on("click", function (e) {
      console.log("on click " + deletID);
      $.ajax({
        type: "GET",
        url:
          server_url +
          `customerService/removeCustomerInvoiceAndServiceData/${deletID}/${inID}`,
        enctype: "multipart/form-data",
        headers: authHeader,
        processData: false,
        contentType: false,
        data: null,
        success: function (response) {
          console.log("DELETE API SUCCEED !!");

          $("#error_block").empty();
          $("#error_block").show();
          $("#error_block").append("Invoice Deleted!");
          setTimeout(function () {
            $("#error_block").hide();
          }, 3000);
          setTimeout(function () {
            location.reload(true);
          }, 500);
        },
        error: function (error) {
          console.log("Error occurred");
          console.log(error);
        },
      });
    });
  });

  function payCalc() {
    var inAmount = $("#payInvoiceTotal").val();
    var declaredTds = $("#payDeclaredTds").val();
    var actualTds = $("#payActualTds").val();

    var tds = parseInt(declaredTds) + parseInt(actualTds);
    var amount = parseInt(inAmount) - parseInt(tds);
    if (isNaN(amount)) amount = "";
    {
      document.getElementById("payTotal").value = amount;
    }
  }*/
/*
  $(document).on("change mouseout", "#payInvoiceTotal", function () {
    //   var currentRow = $(this).closest("tr");
    payCalc();
  });
  $(document).on("change mouseout", "#payDeclaredTds", function () {
    //   var currentRow = $(this).closest("tr");
    payCalc();
  });
  $(document).on("change mouseout", "#payActualTds", function () {
    //   var currentRow = $(this).closest("tr");
    payCalc();
  });
*/
  

  //email page


