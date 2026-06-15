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
 	
 	
 	$('#purchaseTDate').change(function() {
    	getPurchase($("#purchaseFDate").val(),$("#purchaseTDate").val());
 
	});

   $('#purchaseFDate').change(function() {	
    	getPurchase($("#purchaseFDate").val(),$("#purchaseTDate").val());
 
	});
 });
 
	
	
function getPurchase(fromdate,todate)
{
$.ajax({
    type: "GET",
    url: server_url + `billing/get/${fromdate}/${todate}`,
    
    enctype: "multipart/form-data",
    headers: authHeader,
    processData: false,
    contentType: false,
    data: null,
    success: function (response) {
      console.log(response);
      var orderTable = $("#purchaseTable").DataTable({
		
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
        		var action ='<a class="btn01" href="viewBilling?PoId='+data.id+'">'+data.number+'</a>';
        		return action;
        	}     
          },
          { data: "date" },
          { data: "customer" },
          { data: "total" },
          {
            data: null,
	            render: function (data, type, row) {
	            	var id = data.id;
	            	var action = "";
					action = `<a  class ="pdf" id=${id}><img style="width: 20px;"  src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAAAAXNSR0IArs4c6QAAAkZJREFUWEft2LGL01AcB/DvLzFO3qSiKHiHi2B1cnU6UMRFuBtUOBDvmleJIKLoJNpDXA5dnC7vBXWsKDirgzq4iJuogzg5ifoH2LT5yjvaUmx7IblEetJMhfd7v3z6fa9pEsGYHTJmHmweUBAEu1txvCLAcQC7siRJkZta69tZ5nRrRyZUU6oB8nSepnaOiNxY1fpO1vmjQb7/A8COrA3/qr8WGnM3S4/1QMzSaK1W5CFIu8R7++ZmQhUKIln3yEctx3mbF1U4SEfR8sWlpem8qEJBIrK8qnXdLldeVGmgvKhSQXlQpYNGoUJjhp67WBDwBiKvh14ukmSGIue6Y/8ElOW6NQGlpTVJaJJQWgJp4xveQ/3/U0qpfUI+g8iXUOszSimPZMUlFyhyFcDH0JhDXdQFpeokb/UjCwElQEPIdwlwwgWmKHLegmq+/xvAN9fzjrbj+BKAU6ExlZpSoZAHEmBGgOkyQA+E/JAA80LuF8eZ7QNtBXAZjvOSSfJUG3NQVavKcZw9BOZB9hKzsEISsrcWi4uLU57jnITIfYi86oBiAFssyGu3n8Su+8IuWQ9EzgE4XEZCdsk+9xqLPO6AmgA+tZJk1nXdOZBX1hLy/fcCHBm2wQtJqLOHBkBBEGxrtVoVkAsC+AC+2j1UKijtZ5x1fMMJZT1hWv1/AKpWf0Jke9o3zTVO/gqjaOhDaGmP0utBCTS0MWeH1YwE2ZcNSbN5DyLHCOzMlcTgpO8AnrfJ61EU2c8Dx+Z5HVNQIpnbjF1CfwA4JVM0Lf5QIAAAAABJRU5ErkJggg=="/></a>`; 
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
      ajaxerrormsg(error);
    },
  });
	
	
	
  }


$(document).on("click ", ".pdf", function (e) {
    e.preventDefault();
    
	var id = $(this).attr('id');

    var downloadPdf = server_url + `generatefile/generateBill/${id}`;
    
    window.location.href = downloadPdf;
    
 //   window.open(downloadPdf, "_blank");  
});


