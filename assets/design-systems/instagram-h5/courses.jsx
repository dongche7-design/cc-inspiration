import React, { useState } from 'react'
import { Button, ListItem, Bookmark, SearchBar, Filter, BottomSheet, Image } from './components.mjs'
const data = [
  ['海岸风景水彩', '绘画', 0],
  ['咖啡与甜点', '烘焙', 2],
  ['建筑光影速写', '绘画', 5],
  ['日落摄影', '摄影', 6],
  ['城市扫街', '摄影', 7],
  ['水果塔制作', '烘焙', 8],
]
const categories = ['全部', '绘画', '摄影', '烘焙']
export default function Courses() {
  let [q, filter] = useState(''),
    [tab, select] = useState(0),
    [item, open] = useState(null),
    [booked, set] = useState([])
  let list = data.filter(
    ([name, kind]) => (!tab || kind === categories[tab]) && (name + kind).includes(q.trim()),
  )
  return (
    <div className="stack pad">
      <small className="muted">STUDIO / WEEKEND</small>
      <h1>周末课堂</h1>
      <SearchBar placeholder="搜索课程" onChange={filter} />
      <Filter items={categories} onSelect={select} />
      {list.map((x) => (
        <ListItem
          key={x[0]}
          name={x[0]}
          note={x[1] + (booked.includes(x) ? ' · 已预约' : ' · 周六 14:00')}
          index={x[2]}
          onClick={() => open(x)}
          action={<Bookmark />}
        />
      ))}
      {!list.length && <p>没有符合条件的课程</p>}
      {item && (
        <div className="cover">
          <BottomSheet title={item[0]} onClose={() => open(null)}>
            <Image index={item[2]} alt={item[0]} ratio="4/3" />
            <div>周六 14:00 · 创意工坊</div>
            <Button
              onClick={() => {
                set(booked.includes(item) ? booked.filter((x) => x !== item) : [...booked, item])
                open(null)
              }}
            >
              {booked.includes(item) ? '取消预约' : '预约课程'}
            </Button>
          </BottomSheet>
        </div>
      )}
    </div>
  )
}
