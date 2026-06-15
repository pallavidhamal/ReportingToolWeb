var deleteId;

console.log("---server_url-------",server_url);
console.log("---server_url-------",contextPath);

$(document).ready(function () {
  $.ajax({
    type: "GET",
    url: server_url + "customerMaster/getAllCustomerInfoDetails",
    enctype: "multipart/form-data",
    headers: authHeader,
    processData: false,
    contentType: false,
    data: null,
    success: function (response) {
      console.log(response);
      var orderTable = $("#customerMaster").DataTable({
        destroy: true,
        data: response.payload,
        dom: "lBfrtip",
        buttons: [
          {
            extend: "excel",
            filename: "customerMaster",
            title: "",
            text: "Export to Excel",
            titleAttr: "Export to Excel",
            exportOptions: {
              columns: ":not(:last-child)",
            },
          },
        ],
        columns: [
          {
            data: function (data, type, dataToSet) {
              return data.firstName + " " + data.lastName + " / " + data.companyName;
            },
          },
          /* { data: 'firstName' +'lastName'  },*/
          { data: "gstRegistrationNo" },
          { data: "gstin" },
          { data: "mobileNumber" },
          { data: "currencyName" },
          { data: "openingBalance" },

          {
            data: null,
            render: function (data, type, row) {
              var id = data.customerId;
              var action = `<a class="details-btn editCustomerbtn" id=${id}>Edit</a> <a class="details-btn deleteCustomerbtn delete-btn  mt-4  " id=${id}>Delete</a>`;
              return action;
            },
          },
        ],
      });
    },
    error: function (error) {
      console.log(error);
    },
  });
  // edit button
  // $(".editCustomerbtn").click(function(){
  $("#customerMaster").on("click", ".editCustomerbtn", function () {
    var editId = $(this).attr("id");
  //  localStorage.setItem("dataId", editId);

   // window.location.href = contextPath + `/editCustomer`;
    window.location.href = contextPath+ `/editCustomer?id=`+editId;
  });

  //DELETE modal button , modal call
  //$(".deleteCustomerbtn").click(function(){
  $("#customerMaster").on("click", ".deleteCustomerbtn", function () {
    deleteId = $(this).attr("id");
    console.log("deleteID-" + deleteId);
    $("#delCustomer").modal("show");
  });

  // Delete api call
  $("#customerDel").on("click", function (e) {
    console.log("in click " + deleteId);
    $.ajax({
      type: "GET",
      url:
        server_url +
        `customerMaster/deleteCustomerInfoDetailsByCustomerId/${deleteId}`,
      enctype: "multipart/form-data",
      headers: authHeader,
      processData: false,
      contentType: false,
      data: null,
      success: function (response) {
        console.log("API CALLING OF DELETE");
        $("#success_block").empty();
        $("#success_block").show();
        $("#success_block").append("Customer Deleted!");
        setTimeout(function () {
          $("#success_block").hide();
        }, 3000);
        setTimeout(function () {
          location.reload(true);
        }, 500);
        //location.reload(true);
      },
      error: function (error) {
        console.log(error);
      },
    });
  });
});
