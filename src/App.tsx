import { useEffect, useRef, useState } from 'react'
import './App.css'
import mediaManifest from './assets/visit/manifest.json'
import { getMilestoneDocument, MilestoneContent } from './MilestoneContent'

const milestonePictures = import.meta.glob<string>('./assets/pictures/*.{jpg,jpeg,png,webp}', { eager: true, query: '?url', import: 'default' })
const milestones = [
  { year: '1930', title: 'Thành lập Đảng Cộng sản Việt Nam' },
  { year: '1945', title: 'Cách mạng Tháng Tám thành công' },
  { year: '1954', title: 'Chiến thắng Điện Biên Phủ' },
  { year: '1975', title: 'Đại thắng mùa Xuân 1975' },
  { year: '1986', title: 'Đại hội VI và công cuộc Đổi mới' },
]
const memberImages = import.meta.glob<string>('./assets/members/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}', { eager: true, query: '?url', import: 'default' })

const members = ['bn.jpg', 'mt.png', 'dk.jpg','qd.jpg', 'mk.jpg', 'tp.jpg', 'qt.jpg', 'th.jpg', 'xt.jpg'].map((filename, index) => ({
  id: index + 1,
  name: [
  'Bảo Ninh',
  'Minh Tuấn',
  'Đăng Khoa',
  'Quốc Duy',
  'Minh Khôi',
  'Thiên Phú',
  'Quốc Triệu',
  'Thư Hoàng',
  'Xuân Tùng',
][index],
  image: memberImages[`./assets/members/${filename}`],
}))

const mediaSources = import.meta.glob<string>('./assets/visit/*.{jpg,mp4}', { eager: true, query: '?url', import: 'default' })
const visitMedia = mediaManifest.map((item, index) => ({
  id: index + 1,
  src: mediaSources[`./assets/visit/${item.filename}`],
  type: item.type,
  poster: item.poster ? mediaSources[`./assets/visit/${item.poster}`] : undefined,
  label: item.label.trim(),
}))
type Selection = { type: 'milestone' | 'milestone-image' | 'photo' | 'album'; index: number }

function VisitMedia({ index, large = false }: { index: number; large?: boolean }) {
  const photo = visitMedia[index]
  if (photo.type === 'video') {
    return large
      ? <video key={photo.src} className="visit-image visit-image--large visit-video" controls autoPlay muted playsInline preload="metadata" poster={photo.poster} aria-label={photo.label || 'Video'}><source src={photo.src} type="video/mp4" />Trình duyệt không hỗ trợ phát video.</video>
      : <div className="video-preview"><img className="visit-image" src={photo.poster} alt={photo.label || 'Ảnh xem trước video'} loading="lazy" /><span className="video-badge"><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m8 5 11 7-11 7Z" /></svg>Video</span></div>
  }
  return <img className={`visit-image${large ? ' visit-image--large' : ''}`} src={photo.src} alt={photo.label || 'Ảnh trong album'} loading="lazy" />
}

function MilestoneImage({ year, title, large = false }: { year: string; title: string; large?: boolean }) {
  const src = Object.entries(milestonePictures).find(([path]) => path.split('/').pop()?.split('.')[0] === year)?.[1]
  return <img className={`milestone-image${large ? ' milestone-image--large' : ''}`} src={src} alt={`Tư liệu minh họa: ${title}`} loading="lazy" />
}

function App() {
  const [selection, setSelection] = useState<Selection | null>(null)
  const [activeSection, setActiveSection] = useState('gioi-thieu')
  const [memberPage, setMemberPage] = useState(0)
  const membersPerPage = 3
  const memberPageCount = Math.ceil(members.length / membersPerPage)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const headerRef = useRef<HTMLElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const selectedMilestone = selection?.type === 'milestone' || selection?.type === 'milestone-image' ? milestones[selection.index] : null

  useEffect(() => {
    const header = headerRef.current
    if (!header) return
    const updateHeight = () => document.documentElement.style.setProperty('--header-height', `${header.getBoundingClientRect().height}px`)
    updateHeight()
    const observer = new ResizeObserver(updateHeight)
    observer.observe(header)
    return () => {
      observer.disconnect()
      document.documentElement.style.removeProperty('--header-height')
    }
  }, [])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (selection) {
      if (!dialog.open) dialog.showModal()
      contentRef.current?.scrollTo({ top: 0 })
      const previousOverflow = document.body.style.overflow
      document.body.style.overflow = 'hidden'
      return () => { document.body.style.overflow = previousOverflow }
    }
    if (dialog.open) dialog.close()
  }, [selection])

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) setActiveSection(entry.target.id)
    }, { rootMargin: '-15% 0px -55% 0px' })
    document.querySelectorAll('main > section').forEach(section => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  function changeSelection(direction: number) {
    if (!selection) return
    const count = selectedMilestone ? milestones.length : visitMedia.length
    const index = selection.index + direction
    if (index >= 0 && index < count) setSelection({ ...selection, index })
  }

  return <>
    <a className="skip-link" href="#gioi-thieu">Đi đến nội dung chính</a>
    <header className="site-header" ref={headerRef}><div className="header-inner">
      <a className="brand" href="#gioi-thieu" aria-label="5 dấu mốc — Trang chủ"><span className="brand-star" aria-hidden="true">★</span><span><strong>5 Dấu mốc</strong><small>Một hành trình lịch sử</small></span></a>
      <nav aria-label="Điều hướng chính">{[
        ['gioi-thieu', 'Giới thiệu nhóm'], ['tham-quan', 'Chuyến tham quan'], ['hanh-trinh', '5 dấu mốc'],
      ].map(([id, label]) => <a key={id} href={`#${id}`} className={activeSection === id ? 'active' : ''} aria-current={activeSection === id ? 'location' : undefined} onClick={() => setActiveSection(id)}>{label}</a>)}</nav>
    </div></header>
    <main className="page-container">
      <section className="content-section group-section" id="gioi-thieu" aria-labelledby="group-title">
        <div className="section-intro">
        <div className="section-heading">
          <h2 id="group-title">Giới thiệu</h2>
          <div className="member-pagination" role="group" aria-label="Chọn trang thành viên">
            <button className="member-page-button" aria-controls="member-list" aria-label="Nhóm thành viên trước" disabled={memberPage === 0} onClick={() => setMemberPage(page => Math.max(0, page - 1))}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M19 12H5m6-6-6 6 6 6" /></svg>
            </button>
            <button className="member-page-button" aria-controls="member-list" aria-label="Nhóm thành viên tiếp theo" disabled={memberPage === memberPageCount - 1} onClick={() => setMemberPage(page => Math.min(memberPageCount - 1, page + 1))}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6" /></svg>
            </button>
          </div>
        </div>
        <p className="muted-note">Chúng em đến từ...</p>
        <p className='muted-note'>Nhóm: 4</p>
        <p className='muted-note'>Lớp: 23C01</p>
        <p className='muted-note'>Môn: Lịch sử Đảng Cộng sản Việt Nam</p>
        <p className='muted-note'>Trường: Đại học Khoa học tự nhiên</p>
        </div>
        <div className="member-viewport" id="member-list">
          <div className="member-track" style={{ transform: `translateX(-${memberPage * 100}%)` }}>
            {Array.from({ length: memberPageCount }, (_, page) => <ul className="member-grid" key={page} aria-label={`Trang thành viên ${page + 1}`} aria-hidden={page !== memberPage} inert={page !== memberPage}>
              {members.slice(page * membersPerPage, (page + 1) * membersPerPage).map(member => <li key={member.id}>
                <figure className="member-card">
                  <img src={member.image} alt={`Chân dung ${member.name}`} width="320" height="320" loading="lazy" />
                  <figcaption>{member.name}</figcaption>
                </figure>
              </li>)}
            </ul>)}
          </div>
        </div>
        <span className="sr-only" aria-live="polite" aria-atomic="true">Trang {memberPage + 1} / {memberPageCount}, thành viên {memberPage * membersPerPage + 1}–{Math.min((memberPage + 1) * membersPerPage, members.length)}.</span>
      </section>
      <section className="content-section visit-section" id="tham-quan" aria-labelledby="visit-title">
        <div className="section-intro">
        <div className="section-heading"><h2 id="visit-title">Chuyến tham quan bảo tàng</h2></div>
        {/* [placeholder] Thông tin chuyến tham quan và album ảnh minh chứng. */}
        <p className="muted-note">Album ảnh và video tham quan bảo tàng của nhóm. Click để xem đầy đủ ảnh.</p>
        <div className="visit-info"><span><strong>Địa điểm:</strong> Bảo tàng Chứng tích Chiến tranh</span><span><strong>Ngày tham quan:</strong> 05/11/26</span></div>
        </div>
        <div className="section-body">
        <div className="photo-grid photo-preview">{visitMedia.slice(0, 3).map((photo, index) => <button className="photo-card" key={photo.id} onClick={() => setSelection({ type: 'photo', index })} aria-label={photo.label ? `Xem ${photo.label}` : 'Xem ảnh'} aria-haspopup="dialog"><VisitMedia index={index} />{photo.label && <span>{photo.label}</span>}</button>)}</div>
        <div className="album-action"><button className="album-button" onClick={() => setSelection({ type: 'album', index: 0 })} aria-haspopup="dialog">Xem tất cả ảnh và video <span>({visitMedia.length})</span></button></div>
        </div>
      </section>
      <section className="content-section timeline-section" id="hanh-trinh" aria-labelledby="timeline-title">
        <div className="section-intro">
        <div className="section-heading"><h1 id="timeline-title">5 dấu mốc - Một hành trình lịch sử</h1></div>
        <div className="intro">
          {/* [placeholder] Đoạn giới thiệu hành trình lịch sử. */}
          <p>5 dấu mốc đánh dấu sự hình thành và phát triển của Đảng Cộng sản Việt Nam.</p>
        </div>
        </div>
        <div className="section-body">
        <ol className="timeline">{milestones.map((milestone, index) => <li key={milestone.year}>
          <button className="year-marker" onClick={() => setSelection({ type: 'milestone', index })} aria-label={`Xem dấu mốc ${milestone.year}`} aria-haspopup="dialog">{milestone.year}</button>
          <div className="milestone-card">
            <button className="milestone-image-button" onClick={() => setSelection({ type: 'milestone-image', index })} aria-label={`Phóng to ảnh: ${milestone.title}`} aria-haspopup="dialog"><MilestoneImage year={milestone.year} title={milestone.title} /></button>
            <h3>{milestone.title}</h3>
            <p className="milestone-card-summary">{getMilestoneDocument(milestone.year).summary}</p>
            <button className="view-detail milestone-detail-button" onClick={() => setSelection({ type: 'milestone', index })} aria-label={`Xem chi tiết dấu mốc ${milestone.year}`} aria-haspopup="dialog">Xem chi tiết</button>
          </div>
        </li>)}</ol>
        <p className="timeline-hint">Click vào từng dấu mốc để khám phá câu chuyện lịch sử.</p>
        </div>
      </section>
    </main>
    <footer className="site-footer"><span aria-hidden="true">★</span><p>5 Dấu mốc · Một hành trình lịch sử</p></footer>
    <dialog ref={dialogRef} className={`detail-dialog${selection?.type === 'album' ? ' album-dialog' : ''}`} aria-labelledby="dialog-title" onCancel={() => setSelection(null)} onClose={() => setSelection(null)} onClick={event => { if (event.target === event.currentTarget) setSelection(null) }}>
      {selection && <div className="dialog-layout">
        <header className="dialog-header">
          {selectedMilestone && <span className="dialog-year">{selectedMilestone.year}</span>}
          <h2 id="dialog-title">{selectedMilestone?.title ?? (selection.type === 'album' ? 'Album chuyến tham quan' : visitMedia[selection.index].label || 'Chi tiết')}</h2>
          <button className="close-button" onClick={() => setSelection(null)} aria-label="Đóng cửa sổ">×</button>
        </header>
        <div className="dialog-content" ref={contentRef}>
          {selection.type === 'album' && <div className="photo-grid album-grid">{visitMedia.map((photo, index) => <button className="photo-card" key={photo.id} onClick={() => setSelection({ type: 'photo', index })} aria-label={photo.label ? `Xem ${photo.label}` : photo.type === 'video' ? 'Xem video' : 'Xem ảnh'}><VisitMedia index={index} />{photo.label && <span>{photo.label}</span>}</button>)}</div>}
          {selectedMilestone && selection.type === 'milestone' && <MilestoneContent year={selectedMilestone.year} />}
          {selection.type !== 'album' && <section className="detail-section">{selectedMilestone && <h3>Hình ảnh tư liệu</h3>}{selection.type === 'photo' ? <VisitMedia index={selection.index} large /> : selectedMilestone && <MilestoneImage year={selectedMilestone.year} title={selectedMilestone.title} large />}
            {selectedMilestone && <p className="milestone-caption">{selectedMilestone.title}</p>}
            {selectedMilestone && selection.type === 'milestone-image' && <p className="milestone-image-description">{getMilestoneDocument(selectedMilestone.year).summary}</p>}
          </section>}
        </div>
        {selection.type !== 'album' && <footer className="dialog-footer">
          <button className="page-button secondary" disabled={selection.index === 0} onClick={() => changeSelection(-1)}>Trước</button>
          <span aria-live="polite">{selection.index + 1} / {selectedMilestone ? milestones.length : visitMedia.length}</span>
          {selection.type === 'photo' && <button className="album-return" onClick={() => setSelection({ type: 'album', index: 0 })}>Về album</button>}
          <button className="page-button" disabled={selection.index === (selectedMilestone ? milestones.length : visitMedia.length) - 1} onClick={() => changeSelection(1)}>Sau</button>
        </footer>}
      </div>}
    </dialog>
  </>
}
export default App
