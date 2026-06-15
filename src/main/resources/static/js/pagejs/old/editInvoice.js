
$(document).ready(function () {
    var local01 = localStorage.getItem("dataId");
    var optionsData = "";
    var optionsDataForTax = "";

    $.ajax({
      type: "GET",
      url: server_url + `customerMaster/getAllCustomerInfoDetails`,
      enctype: "multipart/form-data",
      headers: authHeader,
      processData: false,
      contentType: false,
      data: null,
      success: function (response) {
   //     console.log("response", response);
        console.log("response.payload.length",response.payload)
        for (i = 0; i < response.payload.length; ++i) {
          $("#editCustomer").append(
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
  
    // DUE DATE VALIDATION
    function dueDateVal() {
      var invoiceDate = document.getElementById("editInvoiceDate").value;
      var dueDate = document.getElementById("editDueDate").value;
  
      if (Date.parse(dueDate) <= Date.parse(invoiceDate)) {
        $("#error_block").empty();
        $("#error_block").show();
        $("#error_block").append(
          "Due date should be greater than Invoice date  !"
        );
        //  $(valId).focus();
        setTimeout(function () {
          $("#error_block").hide();
        }, 3000);
        document.getElementById("editDueDate").value = "";
      }
    }
  
    //$("#editDueDate").change(dueDateVal());
    $(document).on("change", "#editInvoiceDate", function () {
      dueDateVal();
    });
    $(document).on("change", "#editDueDate", function () {
      dueDateVal();
    });
  
  
    $(function () {
      var counter = 2; 
     // $("#addMore").on("click", function (event) {
      $("table").on("click", "#addMore", function (event) {
        event.preventDefault();
        var newRow = $("<tr>");
        var cols = "";
        // Table columns
        /*    cols += '<th scrope="row">' + counter + "</th>";*/
        
        cols +=
          `<td><select name="titles" id="editService" class="form-input demo editService  form-control" >
                <option value="">Select</option>` +
          optionsData +
          `</select></td>`;
        cols += `<td><input class="editHsn form-control rounded-0 " type="text" id="hsn" ></td>`;
        cols += `<td><input class="editSku form-control rounded-0 " type="text" id="sku" ></td>`;
        cols += `<td><input class="form-control rounded-0 editDesc" type="text" id="description" ></td>`;
        cols += `<td><input class="editQty form-control  rounded-0 " type="text"  id="qty" ></td>`;
        cols += `<td><input class="form-control rounded-0 editRate" type="text" id="rate" ></td>`;
        cols += `<td><input class="form-control rounded-0 editAmount" type="text " id="amount" readonly></td>`;
        cols +=
          `<td><select name="titles" id="tax" class="form-input editTax form-control" >
                <option value="">Select</option>
                    <option value="0">0</option>` +
          optionsDataForTax +
          `</select></td>`;
        cols += `<td><input type="text" id="total" class="form-input form-control editTotal" readonly></td>`;
        cols += `<td><input type="text" id="taxAmt" class="form-input form-control taxAmt" disabled></td>`;
        cols +=
          '<td><a href="#" class="deletBtn deleteBtn1" id="deleteRow"><img  src="static/images/delete.png"  ></a></td>';
  
        
        // Insert the columns inside a row
        newRow.append(cols);
  
        // Insert the row inside a table
        $("#editTableBody").append(newRow);
  
        // Increase counter after each row insertion
        counter++;
        
        // Remove row when delete btn is clicked
        $("table").on("click", "#deleteRow", function (event) {
          $(this).closest("tr").remove();
          counter -= 1;
        });
      });
      
  
      
    });
  
    //----------------- SUBMIT
    $("#submitBtn").click(function (e) {
      console.log("on click ");
      e.preventDefault();
      // alert("in submit SECTION");
      var array = [];
      console.log("CUST id", $("#editCustomer").val());
      console.log("INVOICE id", local01);
  
      var headers = [
        "productService",
        "hsnOrSac",
        "sku",
        "description",
        "quantity",
        "rate",
        "amount",
        "gstID",
        "serviceAmountWithGst",
        "gstAmount",
      ];
      var cnt = 1;
      $("#editInvoice tr")
        .has("td")
        .each(function () {
          // console.log("in tr");
          var arrayItem = {};
          $("td", $(this)).each(function (index, item) {
            if (index == "0" || index == "7") {
              if (index == "0") {
                arrayItem[headers[index]] = $(item).find("option:selected").val();
              } else if (index == "7") {
                arrayItem[headers[index]] = $(item).find("option:selected").val();
                console.log("Tax val", $(item).find("option:selected").val());
              }
            } else {
              arrayItem[headers[index]] = $(item).find("input").val(); //index = 0-8
            }
          });
          array.push(arrayItem);
          cnt++;
        });
  
      console.log("stringify", JSON.stringify(array));
      console.log("stringify", array);
      if (NotAllowedNullVal($("#editCustomer"), "Customer field", "#error_block"))
        if (NotAllowedNullVal($("#editDueDate"), "Due Date", "#error_block"))
          if (NotAllowedNullVal($("#tds"), "TDS ", "#error_block"))
          if (ValidateNotNull(".editService", "service"))
            if (ValidateNotEmpty(".editQty", "Quantity"))
              if (numVal(".editQty", "Quantity"))
                if (ValidateNotEmpty(".editRate", "Rate"))
                  if (numVal(".editRate", "Rate"))
                    if (ValidateNotNull(".editTax", "Tax")) 
                    {
                      /* if (
                                                                NotAllowedNullVal($("#desc"), "Description", "#error_block")
                                                            )*/
                      var add_form_data = {
                        invoiceID: local01,
                        customerID: $("#editCustomer").val(),
                        custEmailId: $("#editCustomerEmail").val(),
                        dueDate: $("#editDueDate").val(),
                        customerBillingAddress: $("#editBillingAdd").val(),
                        terms: $("#editTerms").val(),
                        shippingTo: $("#editShippingTo").val(),
                        shippingVia: $("#editShipVia").val(),
                        shippingDate: $("#editShippingDate").val(),
                        invoiceTds: $("#tds").val(),
                        trackingNo: $("#editTrackingNo").val(),
                        invoiceDate: $("#editInvoiceDate").val(),
                        subTotal: $("#subTotal").val(),
                        totalAmount: $("#total02").val(),
                        igstAmount: $("#igst").val(),
                        cgstAmount: $("#cgst").val(),
                        sgstAmount: $("#sgst").val(),
                        // balance: $("#bal").val(),
                        messageInvoice: $("#invoiceMsg").val(),
                        messageStatement: $("#statementMsg").val(),
                        invoiceTds: $("#tds").val(),
  
                        customerInvoiceServiceDtos: array,
                      };
                      console.log("add_form_data", add_form_data);
                      $.post({
                        url:
                          server_url +
                          `customerService/updateCustomerInvoiceAndServiceData`,
                        contentType: "application/json",
                        headers: authHeader,
                        data: JSON.stringify(add_form_data),
                        success: function (response) {
                          console.log(
                            "POST EDIT INVOICE DATA SUCCESSFULLY !!!",
                            response
                          );
                          if (response.status == "OK") {
                            //    window.location.href = "http://localhost:8080/invoicingweb/invoice";
  
                            $("#previewModal").modal({
                              backdrop: "static",
                              keyboard: false,
                            });
                            customerId = response.payload.customerID;
                            incoiceNO = response.payload.invoiceNo;
                            //$("#from").val(response.payload.fromEmailID);
                            $("#to").val(response.payload.custEmailId);
                            $("#bcc").val(response.payload.bccEmailID);
                            $("#cc").val(response.payload.fromEmailID);
                            $("#subject").val(response.payload.subject);
                            $("#body").val(response.payload.mailBody);
                            //$('#from2').val($('#from').val());
                            //document.getElementsByClassName("from2").innerHTML = $("#from").val();
                            document.getElementById("from2").innerHTML =
                              $("#from").val();
                            //  document.getElementById("from3").innerHTML =
                            //      $("#from").val();
                            document.getElementById("to2").innerHTML =
                              $("#to").val();
                            document.getElementById("invoice2").innerHTML =
                              response.payload.invoiceNo;
                            document.getElementById("invoiceN").innerHTML =
                              response.payload.invoiceNo;
                            document.getElementById("due").innerHTML =
                              response.payload.dueDate;
                            document.getElementById("inr").innerHTML =
                              response.payload.totalAmount;
  
                            $(document).on("change mouseout", "#to", function () {
                              document.getElementById("to2").innerHTML =
                                $("#to").val();
                            });
                          }
                          //--------POST INVOICE MAIL API
                          $("#save").on("click", function (e) {
                            e.preventDefault();
                            {
                              var add_form_data = {
                                customerID: customerId, // "9374bdd32d",
                                invoiceNo: response.payload.invoiceNo, //"INVOICE-00448",
                                toEmailID: $("#to").val(),
                                fromEmailID: $("#from").val(),
                                subject: $("#subject").val(),
                                bccEmailID: $("#bcc").val(),
                                cc: $("#cc").val(),
                                mailBody: $("#body").val(),
                              };
  
                              if (NotAllowedNullVal($("#cc"), "Cc ", "#error_block")) {
                                  $.post({
                                      url:
                                        server_url +
                                        `generateInvoiceAndCreditNote/saveInvoiceMailStatusForCustomer`,
                                      contentType: "application/json",
                                      headers: authHeader,
                                      data: JSON.stringify(add_form_data),
                                      success: function (response) {
                                        console.log("i am in success");
        
                                        if (response.status == "OK") {
                                          console.log(
                                            "POST INVOICE MAIL API SUCCESS !!"
                                          );
                                          //location.reload(true);
        
                                          // SUBMIT MESSAGE
                                          $("#success_block").empty();
                                          $("#success_block").show();
                                          $("#success_block").append(
                                            "Mail will be sent shortly !"
                                          );
                                          setTimeout(function () {
                                            $("#success_block").hide();
                                          }, 3000);
                                          setTimeout(function () {
                                            window.location.href = contextPath + 
                                             `/invoice`;
                                          }, 1000);
                                        }
                                      },
                                      error: function (error) {
                                        console.log(error);
                                        if (error.responseJSON != undefined) {
                                          if (
                                            error.responseJSON.status ==
                                            "DUPLICATE_ENTITY"
                                          ) {
                                            //
                                            // sameData($("#vendorCompanyName").val(), "#error_block") //
                                          } //
        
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
                            }
                          });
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
  
    //------------------
  
    //------------------
    var customerGstin = "";
    function getService() {
      //service get api
      $.ajax({
        type: "GET",
        url: server_url + `serviceMaster/getAllServiceInfo`,
        enctype: "multipart/form-data",
        headers: authHeader,
        processData: false,
        contentType: false,
        data: null,
        success: function (response) {
          //row append
  
          for (i = 0; i < response.payload.length; ++i) {
            $(".editService").append(
              `<option value="${response.payload[i].serviceID}">${response.payload[i].serviceName}</option>`
            );
            optionsData =
              optionsData +
              `<option value="${response.payload[i].serviceID}">
      ${response.payload[i].serviceName}</option>`;
          }
  
          $.ajax({
            type: "GET",
            url:
              server_url +
              `customerService/getCustomerInvoiceListByInvoiceID/${local01}`,
            enctype: "multipart/form-data",
            headers: authHeader,
            processData: false,
            contentType: false,
            data: null,
            success: function (response) {
              console.log("getCustomerInvoiceListByInvoiceID", response);
              console.log("****igstAmount", response.payload.dueDate);
              $("#editDueDate").val(response.payload.dueDate);
              $("#editInvoiceDate").val(response.payload.invoiceDate);
              $("#editShippingTo").val(response.payload.shippingAddress);
              $("#editTerms").val(response.payload.terms);
              $("#editShipVia").val(response.payload.shippingVia);
              $("#editShippingDate").val(response.payload.shippingDate);
              $("#editTrackingNo").val(response.payload.trackingNo);
              $("#invoiceMsg").val(response.payload.messageInvoice);
              $("#statementMsg").val(response.payload.messageStatement);
              var optionValue = $(
                "#editCustomer option:contains(" +
                  response.payload.customerCompanyName +
                  ")"
              ).val();
              console.log("optionValue"+optionValue);
              $("#editCustomer").val(optionValue);
              var CustId = response.payload.customerID;
              var currentRow = $(this).closest("tr");
              console.log("custttt"+CustId);
              getCustomerInfoDetails(CustId);
              console.log(
                "customerInvoiceServiceResponseDtos lenght",
                response.payload.customerInvoiceServiceResponseDtos
              );
              $("#editInvoiceN").val(response.payload.invoiceNo);
  
              // $("#editInvoiceDate").val(response.payload.invoiceDate);
              $("#subTotal").val(response.payload.subTotal);
              $("#total02").val(response.payload.totalAmount);
              $("#bal").val(response.payload.balance);
              $("#tds").val(response.payload.invoiceTds);
              $("#editDueDate").val(response.payload.dueDate);
              $("#cgst").val(response.payload.cgstAmount);
              $("#sgst").val(response.payload.sgstAmount);
              $("#igst").val(response.payload.igstAmount);
  
              // $("#editInvoiceDate").val(response.payload.invoiceDate);
  
              for (
                i = 0;
                i < response.payload.customerInvoiceServiceResponseDtos.length;
                ++i
              ) {
                //var  counter =1;
                //    <th scrope="row">1</th>
              if (i == "0"){
                  
                $("#editTableBody").append(
                  `<tr>
                                       
                                     
                                       <td><select name="titles" id="service" class="form-input demo editService form-control" >
                                        <option value="">Select</option>` +
                    optionsData +
                    `</select></td>
                                       <td><input class="editHsn form-control rounded-0 " type="text" id="hsn" ></td>
                                       <td><input class="editSku form-control rounded-0 " type="text" id="sku" ></td>
                                       <td><input class="editDesc form-control rounded-0" type="text" id="description" ></td>
                                       <td><input class="editQty form-control  rounded-0 " type="text"  id="qty" ></td>
                                       <td><input class="form-control rounded-0 editRate" type="text" id="rate" ></td>
                                       <td><input class="form-control rounded-0 editAmount" type="text " id="amount" readonly></td>
                                       <td><select name="titles" id="tax" class="form-input editTax form-control" >
                                        <option value="">Select</option>
                                        <option value="0">0</option>` +
                    optionsDataForTax +
                    `</select></td>           
                                       <td><input type="text" id="total" class="form-input form-control editTotal" readonly></td>
                                       <td><input type="text" id="taxAmt" class="form-input form-control taxAmt" disabled></td>
                                       <td><a  id="addMore" ><img  src="static/images/plus2.png"  ></a></td>
                               </tr>`
                );
             }else{
                      
                      $("#editTableBody").append(
                              `<tr>
                                                   
                                                 
                                                   <td><select name="titles" id="service" class="form-input demo editService form-control" >
                                                    <option value="">Select</option>` +
                                optionsData +
                                `</select></td>
                                                   <td><input class="editHsn form-control rounded-0 " type="text" id="hsn" ></td>
                                                   <td><input class="editSku form-control rounded-0 " type="text" id="sku" ></td>
                                                   <td><input class="editDesc form-control rounded-0" type="text" id="description" ></td>
                                                   <td><input class="editQty form-control  rounded-0 " type="text"  id="qty" ></td>
                                                   <td><input class="form-control rounded-0 editRate" type="text" id="rate" ></td>
                                                   <td><input class="form-control rounded-0 editAmount" type="text " id="amount" readonly></td>
                                                   <td><select name="titles" id="tax" class="form-input editTax form-control" >
                                                    <option value="">Select</option>
                                                    <option value="0">0</option>` +
                                optionsDataForTax +
                                `</select></td>           
                                                   <td><input type="text" id="total" class="form-input form-control editTotal" readonly></td>
                                                   <td><input type="text" id="taxAmt" class="form-input form-control taxAmt" disabled></td>
                                                   <td><a href="#" class="deletBtn deleteBtn1" id="deleteRow"><img  src="static/images/delete.png"  ></a></td>
                                           </tr>`
                            );
                      
                  }
  
                var service = `${response.payload.customerInvoiceServiceResponseDtos[i].serviceID}`;
                var tax = `${response.payload.customerInvoiceServiceResponseDtos[i].gstID}`;
                var hsn = `${response.payload.customerInvoiceServiceResponseDtos[i].gstID}`;
                console.log("serviceIDD--" + service);
                console.log("tax--" + tax);
                //  console.log("gstID ", `${response.payload.customerInvoiceServiceResponseDtos[i].gstID}`);
                //console.log("Temp ", response.payload.creditNoteServiceResponseDtos[i].serviceID);
                $(".editService").eq(i).val(service);
                // $('.editService').eq(i).val(`${response.payload.creditNoteServiceResponseDtos[i].serviceID}`);
                $(".editHsn")
                  .eq(i)
                  .val(
                    `${response.payload.customerInvoiceServiceResponseDtos[i].hsnOrSac}`
                  );
                $(".editSku")
                  .eq(i)
                  .val(
                    `${response.payload.customerInvoiceServiceResponseDtos[i].sku}`
                  );
                $(".editDesc")
                  .eq(i)
                  .val(
                    `${response.payload.customerInvoiceServiceResponseDtos[i].description}`
                  );
                $(".editQty")
                  .eq(i)
                  .val(
                    `${response.payload.customerInvoiceServiceResponseDtos[i].quantity}`
                  );
                $(".editRate")
                  .eq(i)
                  .val(
                    `${response.payload.customerInvoiceServiceResponseDtos[i].rate}`
                  );
                $(".editAmount")
                  .eq(i)
                  .val(
                    `${response.payload.customerInvoiceServiceResponseDtos[i].amount}`
                  );
                // $('.editTax').eq(i).val(`${response.payload.creditNoteServiceResponseDtos[i].gstID}`);
                $(".editTax").eq(i).val(tax);
                $(".editTotal")
                  .eq(i)
                  .val(
                    `${response.payload.customerInvoiceServiceResponseDtos[i].serviceAmountWithGst}`
                  );
  
                $(".taxAmt")
                  .eq(i)
                  .val(
                    `${response.payload.customerInvoiceServiceResponseDtos[i].gstAmount}`
                  );
              }
              $("table").on("click", "#deleteRow", function (event) {
                $(this).closest("tr").remove();
                // counter -= 1;
              });
            },
          });
          console.log("service dropdown");
          //  console.log("re", response);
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
    getService();
    
    function getCustomerInfoDetails(CustId) {
  	  $.ajax({
  	    type: "GET",
  	    url: server_url + `customerMaster/getCustomerInfoDetailsByCustomerId/${CustId}`,
  	    enctype: "multipart/form-data",
  	    headers: authHeader,
  	    processData: false,
  	    contentType: false,
  	    data: null,
  	    success: function (response) {
  	      console.log("CustId---check-----" + CustId);
  	      console.log("getCustomerInfoDetailsByCustomerId", response);
        //   console.log("re", response);
        customerGstin = response.payload.gstin;
        customerID = response.payload.customerId;
        console.log("customer due date--"+ response.payload.dueDate);
        //$("#creditDate").val(response.payload.invoiceDate);

        $("#editCustomerEmail").val(response.payload.emailId);               
        $("#editBillingAdd").val(response.payload.billingAddress);
       
/*                $("#editShipVia").val(response.payload.shipVia);
        $("#editShippingDate").val(response.payload.shippingDate);
        $("#editTrackingNo").val(response.payload.trackingNo);
        $("#editInvoiceNo").val(response.payload.invoiceNo);
        $("#editTerms").val(response.payload.terms);*/
        //    $("#editInvoiceDate").val(response.payload.invoiceDate);

        //-------
        function validateGST() {
          //alert("in validate")
          $("#sgstdiv").remove();
          $("#cgstdiv").remove();
          $("#igstdiv").remove();

          let first_two_digits_com = Number(
            String(companyGstin1).slice(0, 2)
          );
          let first_two_digits_cust = Number(
            String(customerGstin).slice(0, 2)
          );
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

        //-------
      },
      error: function (error) {
        console.log(error);
        if (error.responseJSON != undefined) {
          console.log("error");
        } else {
          console.log("error");
        }
      },
    })
    };
    // ---------------------------------
  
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
          // console.log("companyGstin1", companyGstin1);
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
      var qty = currentRow.find("td:eq(4) input").val();
      var rate = currentRow.find("td:eq(5) input").val();
      var tax = currentRow.find("td:eq(7) option:selected").text();
  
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
          //console.log("subTax " + subTax);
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
  
          // console.log("SPLIT TAXX " + $(this).val());
          subTax = lineWiseTotalTax.toString().split(",");
          //  console.log("subTax subTax" + subTax);
          subTax.forEach(function (value) {
            total += Number(value);
          });
  
          console.log("The total is: " + total);
          var formattedNumber = total.toFixed(2);
          if (isNaN(formattedNumber)) //formattedNumber = "";
          {
            document.getElementById("igst").value = formattedNumber;
          }
        });
      }
    }
  
    $(document).on(
      "change  mouseout",
      ".editRate ,.editTax , .editQty",
      function () {
        //alert( "Rate " + $(this).val() );
        var currentRow = $(this).closest("tr");
        //calculate(currentRow);
        console.log("change ");
        calculateGst(currentRow);
  
        $(document).on("click mouseout", ".deletBtn", function () {
          var currentRow = $(this).closest("tr");
          calculateGst(currentRow);
        });
        //calculate($(this));
      }
    );
  
    // --------------------------
    function getTax() {
      //service get api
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
            //console.log("tax gstVal", gstVal);
            $(".editTax").append(
              `<option value="${response.payload[i].gstId}">${gstVal}</option>`
            );
            optionsDataForTax =
              optionsDataForTax +
              `<option value="${response.payload[i].gstId}">${gstVal}</option>`;
          }
  
          console.log("tax dropdown", response);
          //     console.log("re", response);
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
    getTax();
  
    //----------------CALCULATION
    $(document).on("change mouseout", ".editQty", function () {
      var currentRow = $(this).closest("tr");
      calculate(currentRow);
    });
    $(document).on("change mouseout", ".editRate", function () {
      var currentRow = $(this).closest("tr");
      calculate(currentRow);
    });
    $(document).on("change mouseout", ".editTax", function () {
      var currentRow = $(this).closest("tr");
      calculate(currentRow);
    });
    $(document).on("change mouseout", "#tds", function () {
      var currentRow = $(this).closest("tr");
      calculate(currentRow);
    });
    $(document).on("click", ".deletBtn", function () {
      var currentRow = $(this).closest("tr");
      calculate(currentRow);
    });
    //---------total subtotal
  
    //-----------
    function calculate(currentRow) {
      var qty = currentRow.find("td:eq(4) input").val();
      var rate = currentRow.find("td:eq(5) input").val();
      var tax = currentRow.find("td:eq(7) option:selected").text();
      var tds = $("#tds").val();
      var amount = parseInt(qty) * parseInt(rate);
      var taxAmt = (amount * parseFloat(tax)) / 100;
      var splitValue = taxAmt / 2;
      var total = (amount * parseFloat(tax)) / 100 + amount;
      if (isNaN(amount)) amount = "";
      {
        currentRow.find("td:eq(6) input").val(amount);
        // currentRow.find("td:eq(8) input").val(total);
      }
      if (isNaN(total)) total = "";
      {
        //  currentRow.find("td:eq(6) input").val(amount);
        currentRow.find("td:eq(8) input").val(total);
      }
      if (isNaN(taxAmt)) taxAmt = "";
      {
        currentRow.find("td:eq(9) input").val(taxAmt);
      }


    var subTotal = 0;
    var amount = 0;
    $(".editAmount").each(function () {
      var lineWiseTotal = $(this).val();
      //console.log("TOTAL AMOUNT"+ $(this).val());
      subTotal = lineWiseTotal.split(",");
      // console.log("Subtotal" + subTotal);
      subTotal.forEach(function (value) {
        amount += Number(value);
       
      });
      console.log("totalforeach: " + amount);
    //   var fTotal = amount - parseInt(tds);
    //   var finalTotal = fTotal.toFixed(2);
      var formattedNumber = amount.toFixed(2);
      //var formattedNumber01 = total.toFixed(2);
  
      console.log("The total in calculate function is: " + amount);
      console.log("formattedNumber: " + formattedNumber);
  
      if (isNaN(formattedNumber)) formattedNumber = "";
      {
        document.getElementById("subTotal").value = formattedNumber;
      }
    //   if (isNaN(finalTotal)) finalTotal = "";
    //   {
    //     document.getElementById("total02").value = finalTotal;
    //   }
    });
    var total = 0;
    $(".editTotal").each(function () {
        var lineWiseTotal = $(this).val();
        //console.log("TOTAL AMOUNT"+ $(this).val());
        subTotal = lineWiseTotal.split(",");
        // console.log("Subtotal" + subTotal);
        subTotal.forEach(function (value) {
          total += Number(value);
         
        });
        var fTotal = total - parseInt(tds);
        var finalTotal = fTotal.toFixed(2);
      if (isNaN(finalTotal)) finalTotal = "";
       {
         document.getElementById("total02").value = finalTotal;
      }

    });
    }
  });
  