$(document).ready(function () {
  $('.loaderwrap').hide();
  $('.spinner').hide();

  // Getting material dropdown list data 
  $.ajax({
    type: 'GET',
    url: server_url + "materialInfoData/getAllMaterialInfo",
    enctype: 'multipart/form-data',
    headers: authHeader,
    processData: false,
    contentType: false,
    data: null,
    success: function (response) {
     // $('#materialCodeVal').append(` <option value="All">All</option>`)
      for (i = 0; i < response.payload.length; i++) {
        $('#materialCodeVal').append(` <option value=${response.payload[i].materialCode}>${response.payload[i].materialCode}</option>`)
      }
      
      var selectValue = $("#materialCodeVal").prop("selectedIndex", 0).val();
      console.log("selectValue", selectValue);
      $('#materialCodeVal').val(selectValue);
      $('#materialCodeVal').selectize({
			sortField: 'text'
		});
      loadIIRreport(selectValue);
    },
    error: function (error) {
      console.log(error)
    }
  })

  // on submit click get data
  $('#poqSubmit').on('click', function () {
    $('.loaderwrap').show();
    $('.spinner').show();
    //  var reportDt = $('#reportDate').val();
    var materialCodeValue = $('#materialCodeVal').val();
    loadIIRreport(materialCodeValue);
  });

  

  // Getting poq list data
  function loadIIRreport(materialCodeVal) {
    var poq_form_data = {
      "materialCode": materialCodeVal
    }

    $.post({
      url: server_url + 'report/getMaterialReportByLast15Days',
      contentType: "application/json",
      headers: authHeader,
      data: JSON.stringify(poq_form_data),
      success: function (response) {
        // hide loader
        $('.loaderwrap').hide();
        $('.spinner').hide();
        // console.log("r",response);
        var orderTable = $('#itemIssuance').DataTable({
          "destroy": true,
          "data": response.payload,
          "dom": 'lBfrtip',
          "buttons": [{
            extend: 'excel',
            filename: 'itemIssuanceReport',
            title: '',
            text: 'Export to Excel',
            titleAttr: 'Export to Excel',
            /* exportOptions: {columns: ':not(:last-child)'}*/
          }, ],
          columns: [{data: 'mat_code'},
            {data: 'mat_Desc'},
            {data: 'avgcons_perdayunits'},
            {data: 'issued_qty'},
            {data: 'last_issue_date'},
          ],
        });
      },
      error: function (error) {
        console.log(error);
      }
    })
  }
})