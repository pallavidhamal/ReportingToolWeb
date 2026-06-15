var deleteId;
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
	
	
	getMaterialIn($('#purchaseFDate').val(),$('#purchaseTDate').val());	
  
});


  
  $('#purchaseTDate').change(function() {
    //	alert($("#purchaseFDate").val());
   // 	alert($("#purchaseTDate").val());
    getMaterialIn($("#purchaseFDate").val(),$("#purchaseTDate").val());
 
});
  $('#purchaseFDate').change(function() {
    //	alert($("#purchaseFDate").val());
   // 	alert($("#purchaseTDate").val());
    getMaterialIn($("#purchaseFDate").val(),$("#purchaseTDate").val());
 
});
	
	
  function getMaterialIn(fromdate,todate)
  {
	$.ajax({
    type: "GET",
    url: server_url + `grn/getBydateRange/${fromdate}/${todate}`,
    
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
        		var action ='<a class="btn01" href="viewGrn?grnno='+data.grnno+'">'+data.grnno+'</a>';
        		return action;
        	}
          },
          { data: "indate",
			render: function (data, type, row) {
				if (type === 'sort' || type === 'type') {
                    return data;
                }
      	 		return moment(new Date(data).toString()).format('DD-MM-YYYY');
   			}  
   		   },
          { data: "purchaseResponseDto" ,
	          render:function(data,type,row) {
				
        		var action ='<a class="btn01" href="viewPurchase?PoId='+data.id+'">'+data.poNo+'</a>';
        		return action;
        	}
    	  },
          { data: "purchaseResponseDto.poDate" },
		  { data: "challanno" },
		  { data: "vaicalno" },
		/*  {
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
          },*/
		  
		  
		  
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