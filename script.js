const inputTugas = $("#inputTugas");
const inputTanggal = $("#inputTgl");
const btnTambah = $("#btnTambah");
const daftarTugas = $("#daftarTugas");
const jumlahTugas = $("#jumlahTugas");

let itemEdit = null;
let i = 0;

btnTambah.click(function () {
  let teksTugas = inputTugas.val();
  let teksTgl = inputTanggal.val();

  if (itemEdit !== null) {
    let spanEdit = itemEdit.find("span");

    spanEdit.html(teksTugas + "<br> tenggat: " + teksTgl);
    btnTambah.text("Tambah data");
    itemEdit = null;

    inputTugas.val("");
    inputTanggal.val("");

    return;
  }

  if (teksTugas === "") {
    alert("Data harus dimasukkan!");
    return;
  }
  if (teksTgl === "") {
    alert("Tanggal harus dimasukkan!");
    return;
  }

  let listBaru = $("<li></li>");
  let spanBaru = $("<span></span>");
  let div = $("<div></div>");
  let buttonDelete = $("<button></button>");
  let buttonEdit = $("<button></button>");
  let buttonStatus = $("<button></button>");

  buttonDelete.addClass("btn-delete");
  buttonEdit.addClass("btn-edit");
  buttonStatus.addClass("btn-status");
  div.addClass("div-fitur");

  spanBaru.html(teksTugas + "<br> tenggat: " + teksTgl);
  buttonDelete.html("X");
  buttonEdit.html("Edit");
  buttonStatus.html("Progress");

  i += 1;
  jumlahTugas.text(`Jumlah Tugas: ${i}`);

  div.append(buttonEdit);
  div.append(buttonDelete);
  listBaru.append(spanBaru);
  listBaru.append(buttonStatus);
  listBaru.append(div);
  daftarTugas.append(listBaru);

  inputTugas.val("");
  inputTanggal.val("");

  buttonStatus.click( function () {
    if (buttonStatus.text() === "Progress") {
      buttonStatus.css("backgroundColor", "#6FCF97");
      buttonStatus.html("Done");
      spanBaru.css("textDecoration", "line-through");
      i -= 1;
    } else {
      buttonStatus.css("backgroundColor", "#daa464");
      buttonStatus.html("Progress");
      spanBaru.css("textDecoration", "none");
      i += 1;
    }
    jumlahTugas.text(`Jumlah Tugas: ${i}`);
  });

  buttonDelete.click( function () {
    listBaru.remove();
    i -= 1;
    jumlahTugas.text(`Jumlah Tugas: ${i}`);
  });

  buttonEdit.click( function () {
    inputTugas.val(teksTugas);
    inputTanggal.val(teksTgl);

    btnTambah.text("Ubah Data");

    itemEdit = listBaru;
  });
});
