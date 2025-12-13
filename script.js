const showModal = document.getElementById('show-modal')
const modal = document.getElementById('modal-Id')
const btnCloseModal = document.getElementById('btn-close')

showModal.addEventListener('click',()=>{
  modal.showModal()
})

btnCloseModal.addEventListener('click', ()=>{
  modal.close()
})