$(document).ready(function () {
  $.ajax({
    type: "GET",
    url: server_url + "customerService/getAllCustomerInvoiceAndServiceList",
    enctype: "multipart/form-data",
    headers: authHeader,
    processData: false,
    contentType: false,
    data: null,
    success: function (response) {
      console.log(response);
      var orderTable = $("#invoiceTable").DataTable({
        destroy: true,
        data: response.payload,
        dom: "lBfrtip",
        buttons: [
          {
            extend: "excel",
            filename: "invoiceTable",
            title: "",
            text: "Export to Excel",
            titleAttr: "Export to Excel",
            exportOptions: {
              columns: ":not(:last-child)",
            },
          },
        ],
        columns: [
          { data: "invoiceNo" },
          { data: "invoiceDate" },
          { data: "dueDate" },
          { data: "customerCompanyName" },
          { data: "totalAmount" },
          //  { data: "balance" },

          {
            data: null,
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
          },
        ],
      });


    },
    error: function (error) {
      console.log(error);
      if (error.responseJSON != undefined) {
        console.log("error undefined");
      } else {
        console.log("Server Error! Please contact administrator");
      }
    },
  });

  $("#invoiceTable").on("click", ".invoicePaymentbtn", function () {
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
  }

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

  //journal

  $("#invoiceTable").on("click", ".journalbtn", function () {
    var editInvoiceId = $(this).attr("id");
    //localStorage.setItem("dataId", editInvoiceId);
    console.log("edit id-" + editInvoiceId);

    window.location.href = contextPathUrl + `/journalList?inv=` + editInvoiceId;
  });

  //email page

  $("#emailLinkBtn").on("click", function (e) {
    /*		var editInvoiceId = $(this).attr("id");
		localStorage.setItem("dataId", editInvoiceId);
		console.log("edit id-" + editInvoiceId);*/

    window.location.href = contextPath + `/emailPage`;
  });
});
