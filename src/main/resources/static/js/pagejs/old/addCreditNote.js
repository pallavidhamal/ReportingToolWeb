$(document).ready(function () {
    var optionsData = "";
    var optionsDataForTax = "";



 getCategory();
 getTax();

    //code for get all customer
    $.ajax({
        type: "GET",
        url: server_url + `customerMaster/getAllCustomerInfoDetails`,
        enctype: "multipart/form-data",
        headers: authHeader,
        processData: false,
        contentType: false,
        data: null,
        success: function (response) {
            for (i = 0; i < response.payload.length; ++i) {
                $("#customerName").append(
                    `<option value="${response.payload[i].customerId}">${response.payload[i].companyName}</option>`
                );
            }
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

    //code for cust details by iD

    //code for cust details by iD
    var customerGstin = "";
    var customerID="";
    $("#customerName").on("change", function (e) {
        console.log(e.target.value);
        let local = e.target.value;
        var currentRow = $(this).closest("tr");
        $.ajax({
            type: "GET",

            url:
                server_url +
                `customerMaster/getCustomerInfoDetailsByCustomerId/${local}`,
            enctype: "multipart/form-data",
            headers: authHeader,
            processData: false,
            contentType: false,
            data: null,
            success: function (response) {
                // console.log("I am in get id API");
                console.log("cust master by id ", response);
                customerGstin = response.payload.gstin;
                console.log("customerGstin", customerGstin);
                customerID = response.payload.customerId;
                //console.log("customer email id"+ response.payload.emailId);
                $("#customerEmail").val(response.payload.emailId);
                $("#dueDate").val(response.payload.dueDate);
                $("#billingAdd").val(response.payload.billingAddress);
                $("#terms").val(response.payload.terms);
                $("#shippingTo").val(response.payload.shippingAddress);
                $("#shipVia").val(response.payload.shipVia);
                $("#shippingDate").val(response.payload.shippingDate);
                $("#trackingNo").val(response.payload.trackingNo);
                $("#creditNo").val(response.payload.invoiceNo);

                //--------------------
                
                //validateGST
                function validateGST() {
                    //alert("in validate")
                    $("#sgstdiv").remove();
                    $("#cgstdiv").remove();
                    $("#igstdiv").remove();

                    let first_two_digits_com = Number(String(companyGstin1).slice(0, 2));
                    let first_two_digits_cust = Number(String(customerGstin).slice(0, 2));
                    console.log("first_two_digits_com" + first_two_digits_com);
                    console.log("first_two_digits_cust" + first_two_digits_cust);
                    if (first_two_digits_com == first_two_digits_cust) {
                        $("#calculation").append(
                            `<div class="md-3 m-2  d-flex" id="sgstdiv">
	                                                        <label class="form-label calc_lable" >SGST</label>&nbsp;
	                                                        <input type="text" id="sgst" class=" form-input form-control sgst" disabled />
	                                               </div>` +
                            `<div class="md-3 m-2  d-flex" id="cgstdiv">
	                                                    <label class="form-label calc_lable" >CGST</label>&nbsp;
	                                                    <input type="text" id="cgst" class=" form-input form-control cgst" disabled />
	                                               </div>`
                        );
                    } else {
                        //show IGST
                        // alert("not equal");
                        $("#calculation")
                            .append(`<div class="md-3 m-2  d-flex" id="igstdiv">
	                             <label class="form-label calc_lable" >IGST</label>&nbsp;
	                             <input type="text" id="igst" class=" form-input form-control" disabled />
	                         </div>`);
                    }
                }
                validateGST();

                //--------------------

                //calc gst
                calculateGst(currentRow);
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

   
   

    //code for add more button

    $(function () {
        var counter = 2;
        $("#addmorebtn").on("click", function (event) {
            event.preventDefault();

            //var counter = 1;
            var newRow = $("<tr>");
            var cols = "";

            // Table columns
            /*cols += '<th id="tdId">' + counter + "</th>";*/

            cols +=
                `<td><select name="titles"  id="categoryName"   class="form-input form-control categoryName" >
	    <option value="">Select</option>` +
                optionsData +
                `</select></td></td>`;
            cols += `<td><input class="form-input form-control desc" type="text" id="desc"></td>`;
            cols += `<td><input class="form-input form-control qty" type="text" id="qty"></td>`;
            cols += `<td><input class="form-input form-control rate" type="text" id="rate"></td>`;
            cols += `<td><input class="form-input form-control amt" type="text" id="amt" disabled ></td>`;
            cols +=
                `<td><select name="titles" id="tax"  class="form-input form-control tax">
	    <option value="">Select</option>
		` +
                optionsDataForTax +
                `</select></td>`;
            cols += `<td><input type="text" id="total" class="form-input form-control total" disabled></td>`;
            cols += `<td><input type="text" id="taxAmt" class="form-input form-control taxAmt" disabled></td>`;
            cols += `<td><img src="static/images/delete.png" alt="deleteLogo" id="deleteRow" class="Delete-logo delcal deleteBtn1"></td>`;

            // Insert the columns inside a row
            newRow.append(cols);

            // Insert the row inside a table body
            $("#tBody").append(newRow);

            counter++;

            $("#tBody").on("click", "#deleteRow", function (event) {
                $(this).closest("tr").remove();
                counter -= 1;
            });
        });
    });

    //----------------------api calling for adding credit note----------------------------

    $("#addCreditNote").on("submit", function (e) {
        e.preventDefault();

        //alert('in submit');
        var array = [];
        // var headers = [];

        var headers = [
            "service",
            "description",
            "quantity",
            "rate",
            "amount",
            "tax",
            "serviceAmountWithGst",
			"gstAmount",
        ];

        var cnt = 1;

        $("#creditNoteTable tr")
            .has("td")
            .each(function () {
                // console.log("in tr");
                var arrayItem = {};

                $("td", $(this)).each(function (index, item) {
                    if (index == "0") {
                        console.log($(item));

                        var selected = $(item).find("option:selected").val();

                        arrayItem[headers[index]] = $(item).find("option:selected").val();
                    }
                    if (index == "5") {
                        //console.log("in td 555--"  + $(item).find("option:selected").val() );

                        arrayItem[headers[index]] = $(item).find("option:selected").val();
                    }
                    if (index != "0" && index != "5") {
                        arrayItem[headers[index]] = $(item).find("input").val();
                    }
                    //console.log("TD arrayitem=" + arrayItem);
                });

                // console.log("testingggg--"+JSON.stringify(arrayItem));
                array.push(arrayItem);

                cnt++;
            });

        console.log(JSON.stringify(array));

        var checkedIds = [];
        var header = ["invoiceID"];

        $("input[type=checkbox]:checked").each(function () {
            console.log("in checkbox");
            var arrayItem = {};

            arrayItem[header] = $(this).val();

            checkedIds.push(arrayItem);
        });
        console.log("-----Checkidss------" + JSON.stringify(checkedIds));
        //console.log("-----Checkidss------"+checkedIds);

        if (NotAllowedNullVal($("#customerName"), "Customer Name", "#error_block"))
            if (NotAllowedNullVal($("#customerEmail"), "Email Id", "#error_block"))
                if (
                    NotAllowedNullVal($("#billingAdd"), "Billing Address", "#error_block")
                )
                    if (
                        NotAllowedNullVal($("#creditDate"), "Credit Date", "#error_block")
                    )
                        //if(validateEmail($("#customerEmail"), "Email Id", "#error_block"))
                        if (ValidateService())
                            if (ValidateDesc())
                                //if(ValidateRate())
                                if (ValidateQty())
                                    if (NumberValidationForQty())
                                        if (ValidateRate())
                                            if (NumberValidationForRate())
                                                if (ValidateTax()) {
                                                    var add_form_data = {
                                                        customerID: $("#customerName").val(),
                                                        creditNoteDate: $("#creditDate").val(),
                                                        subTotal: $("#subTotal").val(),
                                                        totalAmount: $("#total2").val(),
														igstAmount: $("#igst").val(),
														cgstAmount: $("#cgst").val(),
														sgstAmount: $("#sgst").val(),
                                                        creditsRemaining: "0",
                                                        creditNoteDetailsIncomingDto: array,
                                                        customerInvoiceIncomingDtos: checkedIds,
                                                    };

                                                    $.post({
                                                        url:
                                                            server_url + `creditNote/addCreditNoteAndService`,
                                                        contentType: "application/json",
                                                        headers: authHeader,
                                                        data: JSON.stringify(add_form_data),
                                                        success: function (response) {
                                                            //console.log("CUST" +$('#customerName').val());
                                                            console.log("add_form_data",add_form_data);
                                                            console.log(response);
                                                            if (response.status == "OK") {
                                                                console.log(
                                                                    "------preview modal---------" +
                                                                    response.payload.companyName
                                                                );
                                                                $("#previewModal").modal({
                                                                    backdrop: "static",
                                                                    keyboard: false,
                                                                });
                                                                $("#custId").val(response.payload.customerID);
                                                                //left side inputs
                                                                $("#to").val(response.payload.toEmailID);
                                                                $("#from").val(response.payload.fromEmailID);
                                                                $("#bcc").val(response.payload.bccEmailID);
                                                                $("#cc").val(response.payload.cc);
                                                                $("#subject").val(response.payload.subject);
                                                                $("#body").val(response.payload.mailBody);
                                                                //right side inputs
                                                                $("#fromCompanyName").text(
                                                                    response.payload.companyName
                                                                );
                                                                $("#toMailId").text(response.payload.toEmailID);
                                                                $("#creditNoteNo").text(
                                                                    response.payload.customerCreditNoteNo
                                                                );
                                                                $("#companyName").text(
                                                                    response.payload.companyName
                                                                );
                                                                $("#credNoteNo").text(
                                                                    response.payload.customerCreditNoteNo
                                                                );
                                                                $("#cmpyName").text(
                                                                    response.payload.companyName
                                                                );
                                                                $("#totalAmt").text(
                                                                    response.payload.totalAmount
                                                                );
                                                                var custId = response.payload.customerID;
                                                                var creditNoteNo =
                                                                    response.payload.customerCreditNoteNo;
                                                                //window.location.href = "http://localhost:8080/invoicingweb/creditNoteMaster";
                                                            }

                                                            //delete credit  note
                                                            $(".delCreditNote").on("click", function (e) {
                                                                console.log("=======customerrr" + custId);
                                                                console.log(
                                                                    "=======creditnuberrr" + creditNoteNo
                                                                );

                                                                $.ajax({
                                                                    type: "GET",
                                                                    url:
                                                                        server_url +
                                                                        `creditNote/deleteCreditNoteByCustomerIDAndCreditNoteNo/${custId}/${creditNoteNo}`,
                                                                    enctype: "multipart/form-data",
                                                                    headers: authHeader,
                                                                    processData: false,
                                                                    contentType: false,
                                                                    data: null,
                                                                    success: function (response) {
                                                                        //alert("delete api calling");
                                                                        console.log("API CALLING OF DELETE");
                                                                        //alert("delete")
                                                                        location.reload(true);
                                                                    },
                                                                    error: function (error) {
                                                                        console.log(error);
                                                                    },
                                                                });
                                                            });
                                                        },
                                                        error: function (error) {
                                                            console.log(error);
                                                            if (error.responseJSON != undefined) {
                                                                errmssge = error.responseJSON.status;
                                                                console.log(
                                                                    "Error responseJSON",
                                                                    error.responseJSON
                                                                );
                                                            } else {
                                                                console.log("Error !!!");
                                                            }
                                                        },
                                                    });
                                                }
    });

    //api calling onclick of save changes
    $("#saveChanges").on("click", function (e) {
        e.preventDefault();

        {
            var add_form_data = {
                customerID: $("#custId").val(),
                creditNoteNo: $("#creditNoteNo").text(),
                toEmailID: $("#to").val(),
                fromEmailID: $("#from").val(),
                subject: $("#subject").val(),
                bccEmailID: $("#bcc").val(),
                mailBody: $("#body").val(),
                cc: $("#cc").val(),
            };

            $.post({
                url:
                    server_url +
                    `generateInvoiceAndCreditNote/saveCreditNoteMailStatusForCustomer`,
                contentType: "application/json",
                headers: authHeader,
                data: JSON.stringify(add_form_data),
                success: function (response) {
                    //alert("saved");
                    console.log("--response--" + JSON.stringify(response));
                    if (response.status == "OK") {
                        // SUBMIT MESSAGE
                        $("#success_block").empty();
                        $("#success_block").show();
                        $("#success_block").append("Mail will be sent shortly !");
                        setTimeout(function () {
                            $("#success_block").hide();
                        }, 3000);
                        setTimeout(function () {
                            window.location.href = contextPath+`/creditNoteMaster`;
                        }, 1000);

                        //location.reload(true);
                        //window.location.href = "";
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
   
    //date picker
    var selstart ="";
    var selend = "";
    var amountPendingFlag="Payment Completed";
      
    var today = new Date();
	var thirtyDate = new Date();
	thirtyDate.setDate(thirtyDate.getDate() - 30);
	
	var dateFormatEndDate =  today.getFullYear() + '-' + ("0" + (today.getMonth() + 1)).slice(-2) + '-' + ("0" + today.getDate()).slice(-2);
	var dateFormatStartDate =  thirtyDate.getFullYear() + '-' + ("0" + (thirtyDate.getMonth() + 1)).slice(-2) + '-' + ("0" + thirtyDate.getDate()).slice(-2); 
	 //alert("dateFormatStartDate"+dateFormatStartDate);
	 //alert(dateFormatEndDate);
	
    var defaultStart =dateFormatStartDate
    var defaultEnd = dateFormatEndDate
    
	console.log("--------Today's date: " + defaultStart);
	console.log("----------30 days ago date: " + defaultEnd);
	  	 
    
    $(function() {
    	var last30days = moment().subtract(30, 'days');
    	var todaysDate = moment()
    	  $('input[name="daterange"]').daterangepicker({
    	    startDate: last30days,
    	    endDate: moment(),
    	    opens: 'left',
    	    locale: {
    	        format: 'DD-MM-YYYY'
    	      }
    	  }, function(start, end, label) {
    		 
    	        selstart = start.format('YYYY-MM-DD');
    	        selend = end.format('YYYY-MM-DD');
    		  
    	    console.log("A new date selection was made: " + start.format('YYYY-MM-DD') + ' to ' + end.format('YYYY-MM-DD'));
    	  });
    	});
    
	 $('#daterange').on('change', function(){
		 
 		// alert("daterange walaah"+$('#customerName').val());
 		 //alert(amountPendingFlag + selstart + selend);
		 loadInvoice($('#customerName').val(),amountPendingFlag,selstart ,selend );
		 
	 })
	 
	 $('#customerName').on('change', function(){
		 
	     //alert($('#customerName').val());
	 	 //alert(amountPendingFlag + defaultStart + defaultEnd);
		 loadInvoice($('#customerName').val(),amountPendingFlag,defaultStart ,defaultEnd );
		 
	  })
     
 function loadInvoice(customerID, amountPendingFlag ,selstart, selend){
       // console.log("custIDD" + e.target.value);
        //let local = e.target.value;
        //alert("hello");
        //document.getElementById("tBody").innerHTML = "";
        //$('#tBody').clear();
        //e.preventDefault(); 	  
        console.log("local"+customerID);
        console.log("startttt"+selstart);
        console.log("endddddd"+selend);

        {
            var add_form_data = {
                customerID: customerID,
                amountPendingFlag: amountPendingFlag,
                startDate: selstart,
                endDate: selend,
            };

            $.post({
                url:
                    server_url +
                    `reports/generateReportForInvoicePendingAndPaidAmountByDateRange`,
                contentType: "application/json",
                headers: authHeader,
                data: JSON.stringify(add_form_data),
                success: function (response) {
                    console.log("i am in success");
                    console.log(response);
                    console.log("--response--" + JSON.stringify(response));

                    $("#tBodyOfInvoice").empty();

                    for (i = 0; i < response.payload.length; ++i) {
                        $("#tBodyOfInvoice").append(`
					        	<div class="invoice-frame invoice">
                        		<span id="invoiceDate" class="invoice-val invoiceDate"></span> 
                        		<span id="invoiceNo" class="invoice-val invoiceNo"></span>
                        		<input type="checkbox" id="checkboxId" class="invoice-val checkboxId"><br>
                        		<span id="amountt" class="invoice-val amountt"></span><span class="invoice-val currency"></span> 
                        		
                        	</div>`);

                       // console.log("in loop " + `${response.payload[i].currency}`);
                        $(".checkboxId")
                            .eq(i)
                            .val(`${response.payload[i].customerInvoiceID}`);
                        $(".amountt")
                            .eq(i)
                            .text(`${response.payload[i].customerInvoiceAmount}`);
                        $(".invoiceNo")
                            .eq(i)
                            .text(`${response.payload[i].customerInvoiceNo}`);
                        $(".invoiceDate")
                        	.eq(i)
                        	.text(`${response.payload[i].invoiceDate}`);
                        $(".currency")
                        	.eq(i)
                        	.text(`${response.payload[i].currency}`);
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
    }
    
    
    var companyGstin = [];
    var companyGstin1 = "";

    $.ajax({
        type: "GET",
        url: server_url + `companyMaster/getAllCompanyDetails`,
        enctype: "multipart/form-data",
        headers: authHeader,
        processData: false,
        contentType: false,
        data: null,
        success: function (response) {
            console.log("company master all", response);
            for (i = 0; i < response.payload.length; ++i) {
                //console.log("re", `${response.payload[i].companyGstin}`);
                companyGstin.push(`${response.payload[i].companyGstin}`);
                companyGstin1 = `${response.payload[i].companyGstin}`;
                //console.log("companyGstin", companyGstin);
                console.log("companyGstin1", companyGstin1);
            }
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

    function calculateGst(currentRow) {
        var qty = currentRow.find("td:eq(2) input").val();
        var rate = currentRow.find("td:eq(3) input").val();
        var tax = currentRow.find("td:eq(5) option:selected").text();

        var amt = parseInt(qty) * parseInt(rate);
        console.log("amt " + amt);

        var subTax = 0;
        var total = 0;
        let first_two_digits_com = Number(String(companyGstin1).slice(0, 2));
        let first_two_digits_cust = Number(String(customerGstin).slice(0, 2));
        console.log("first_two_digits_com" + first_two_digits_com);
        console.log("first_two_digits_cust" + first_two_digits_cust);

        if (first_two_digits_com == first_two_digits_cust) {
            $(".taxAmt").each(function () {
                var lineWiseTotalTax = $(this).val() / 2;

                console.log("SPLIT TAXX" + lineWiseTotalTax);
                subTax = lineWiseTotalTax.toString().split(",");

                subTax.forEach(function (value) {
                    total += Number(value);
                });

                console.log("The total is: " + total);
                var formattedNumber = total.toFixed(2);
                if (isNaN(formattedNumber)) formattedNumber = "";
                {
                    document.getElementById("sgst").value = formattedNumber;

                    document.getElementById("cgst").value = formattedNumber;
                }
            });
        } else {
            $(".taxAmt").each(function () {
                var lineWiseTotalTax = $(this).val();

                console.log("SPLIT TAXX" + lineWiseTotalTax);
                subTax = lineWiseTotalTax.toString().split(",");

                subTax.forEach(function (value) {
                    total += Number(value);
                });

                console.log("The total is: " + total);
                var formattedNumber = total.toFixed(2);
                if (isNaN(formattedNumber)) formattedNumber = "";
                {
                    document.getElementById("igst").value = formattedNumber;
                }
            });
        }
    }

    $(document).on("change", ".rate ,.tax , .qty", function () {
        //alert( "Rate " + $(this).val() );
        var currentRow = $(this).closest("tr");
        //calculate(currentRow);
			console.log("change ",currentRow)
        calculateGst(currentRow);

        //calculate($(this));
    });

    $(document).on("click mouseout", ".delcal", function () {
        var currentRow = $(this).closest("tr");
        calculateGst(currentRow);
    });
    
  //code for dynamic dropdown of service

    function getCategory() {
        $.ajax({
            type: "GET",
            url: server_url + `serviceMaster/getAllServiceInfo`,
            enctype: "multipart/form-data",
            headers: authHeader,
            processData: false,
            contentType: false,
            data: null,
            success: function (response) {
                for (i = 0; i < response.payload.length; ++i) {
                    $("#categoryName").append(
                        `<option value="${response.payload[i].serviceID}">${response.payload[i].serviceName}</option>`
                    );
                    optionsData =
                        optionsData +
                        `<option value="${response.payload[i].serviceID}">${response.payload[i].serviceName}</option>`;
                }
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
    }
   

    //code for dynamic dropdown of tax

    function getTax() {
        $.ajax({
            type: "GET",
            url: server_url + `gstMaster/getAllGstInfoDetails`,
            enctype: "multipart/form-data",
            headers: authHeader,
            processData: false,
            contentType: false,
            data: null,
            success: function (response) {
                for (i = 0; i < response.payload.length; ++i) {
                    var gstVal = `${response.payload[i].percentValue} ${response.payload[i].description}`;
                    console.log("tax gstVal", gstVal);
                    $(".tax, .tax1").append(
                        `<option value="${response.payload[i].gstId}">${gstVal}</option>`
                    );
                    optionsDataForTax =
                        optionsDataForTax +
                        `<option value="${response.payload[i].gstId}">${gstVal}</option>`;

                    /*  $('.tax, .tax1').append(`<option value="${response.payload[i].gstId}">${response.payload[i].percentValue}</option>`);
                                                 optionsDataForTax=optionsDataForTax+`<option value="${response.payload[i].gstId}">${response.payload[i].percentValue}</option>`;*/
                }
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
    }


});
$(document).on("change", ".qty", function () {
    var currentRow = $(this).closest("tr");
    calculate(currentRow);
});

$(document).on("change", ".rate", function () {
    //alert( "Rate " + $(this).val() );
    var currentRow = $(this).closest("tr");
    calculate(currentRow);
    //calculate($(this));
});

$(document).on("change", ".tax", function () {
    //alert( "Rate " + $(this).val() );
    var currentRow = $(this).closest("tr");
    calculate(currentRow);

    //calculate($(this));
});

$(document).on("click mouseout", ".delcal", function () {
    //alert("hi");
    //alert( "Rate " + $(this).val() );
    var currentRow = $(this).closest("tr");
    calculate(currentRow);
    //calculate($(this));
});

function calculate(currentRow) {
    //alert( "Rate " + thisobj.val() );

    console.log(currentRow);

    var qty = currentRow.find("td:eq(2) input").val();
    var rate = currentRow.find("td:eq(3) input").val();
    var tax = currentRow.find("td:eq(5) option:selected").text();

    var amt = parseInt(qty) * parseInt(rate);
    console.log("amt " + amt);
    var taxAmt = (amt * parseFloat(tax)) / 100;
    //alert("tax amount:" + taxAmt);
    var splitValue = taxAmt / 2;

    var total = (amt * parseFloat(tax)) / 100 + amt;
    if (isNaN(amt)) amt = "";
    {
        currentRow.find("td:eq(4) input").val(amt);
    }

    if (isNaN(total)) total = "";
    {
        currentRow.find("td:eq(6) input").val(total);
    }

    if (isNaN(taxAmt)) taxAmt = "";
    {
        currentRow.find("td:eq(7) input").val(taxAmt);
    }
    
    //for getting subtotal
    
    lineWiseAmountTotal = 0;
    MainSubtotal= 0;
    $(".amt").each(function () {
    	
    	var lineWiseAmount = $(this).val();
    	console.log("lineWiseAmount"+lineWiseAmount);
    	lineWiseAmountTotal = lineWiseAmount.split(",");
    	lineWiseAmountTotal.forEach(function (value) {
    		MainSubtotal += Number(value);
          });
    	
    	var formattedSubtotal = MainSubtotal.toFixed(2);
    	console.log("formattedSubtotal----------------"+ formattedSubtotal);
    	
        if (isNaN(formattedSubtotal)) formattedSubtotal = "";
        {
        	document.getElementById("subTotal").value = formattedSubtotal;
        }
    });

    var subTotal = 0;
    var total = 0;
    $(".total").each(function () {
        var lineWiseTotal = $(this).val();
        console.log("TOTAL AMOUNT" + $(this).val());
        subTotal = lineWiseTotal.split(",");

        subTotal.forEach(function (value) {
            total += Number(value);
        });

        console.log("The total is: " + total);
        var formattedNumber = total.toFixed(2);
        if (isNaN(formattedNumber)) formattedNumber = "";
        {

            document.getElementById("total2").value = formattedNumber;
        }
    });
    console.log("qty=" + qty);
    console.log("rate=" + rate);
    console.log("tax=" + tax);
}

function ValidateService() {
    console.log("hey");
    $(".categoryName").each(function () {
        console.log("in CAT NAMEE");
        console.log("Val in service function-" + $(this).val() + "-");
        if (NotAllowedNullVal1($(this).val(), "Category", "#error_block")) {
            flag = true;
            //console.log("iff-----");
        } else {
            flag = false;
            return flag;
            //console.log("else-----");
        }
    });
    return flag;
}

function ValidateDesc() {
    $(".desc").each(function () {
        console.log("Val in description function-" + $(this).val() + "-");
        if (NotAllowedNullVal1($(this).val(), "Description", "#error_block")) {
            flag = true;
            //console.log("iff-----");
        } else {
            flag = false;
            return flag;
            //console.log("else-----");
        }
    });
    return flag;
}

function ValidateQty() {
    $(".qty").each(function () {
        console.log("Val in QTY function-" + $(this).val() + "-");
        if (NotAllowedNullVal1($(this).val(), "Qunatity", "#error_block")) {
            flag = true;
            //console.log("iff-----");
        } else {
            flag = false;
            return flag;
            //console.log("else-----");
        }
    });
    return flag;
}

function ValidateRate() {
    $(".rate").each(function () {
        console.log("Val in RATE function-" + $(this).val() + "-");
        if (NotAllowedNullVal1($(this).val(), "Rate", "#error_block")) {
            flag = true;
            //console.log("iff-----");
        } else {
            flag = false;
            return flag;
            //console.log("else-----");
        }
    });
    return flag;
}

function ValidateTax() {
    $(".tax").each(function () {
        //console.log("Val in RATE function-"+$(this).val()+"-")
        if (NotAllowedNullVal1($(this).val(), "Tax", "#error_block")) {
            flag = true;
            //console.log("iff-----");
        } else {
            flag = false;
            return flag;
            //console.log("else-----");
        }
    });
    return flag;
}

function NumberValidationForQty() {
    $(".qty").each(function () {
        //console.log("Val in QTY function-"+$(this).val()+"-")

        if (numberValidation($(this).val(), "Qunatity", "#error_block")) {
            flag = true;
            //console.log("iff-----");
        } else {
            flag = false;
            return flag;
            //console.log("else-----");
        }
    });
    return flag;
}

function NumberValidationForRate() {
    $(".rate").each(function () {
        //console.log("Val in QTY function-"+$(this).val()+"-")

        if (numberValidation($(this).val(), "Rate", "#error_block")) {
            flag = true;
            //console.log("iff-----");
        } else {
            flag = false;
            return flag;
            //console.log("else-----");
        }
    });
    return flag;
}

 