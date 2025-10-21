import React, { useState } from 'react'
import { Link } from 'react-router-dom'


const HomePage = () => {
  const [features, setFeatures] =useState([
    {
        id: 1,
        title: 'AI-Powered',
        description: 'Generate blog outlines and content suggestions using advanced AI'
    },
    {
        id: 2,
        title: 'Rich Editor',
        description: 'Full-featured text editor with formatting tools and live preview'
    },
    {
        id: 3,
        title: 'Export Ready',
        description: 'Export your finished articles in multiple formats'
    }
  ])

  return (
    <div className='max-w-4xl mx-auto text-center space-y-4'>
          <div className='mb-[32px]'>
            <h1 className='md:leading-[1] leading-[1.11111] mb-[16px] font-bold text-[32px] '>AI Blog Generator</h1>
            <p className='text-xl text-muted-foreground max-w-2xl mx-auto'>Transform your ideas into compelling blog posts with AI assistance. Generate outlines, write content, and export beautiful articles.</p>
          </div>
          <div className='grid md:grid-cols-3 gap-6 mt-12 mb-[32px]'>
            {features.map((features) => (
                 <div className='bg-card text-card-foreground flex flex-col gap-2 px-6 rounded-xl border border-[#e5e5e5] py-6 shadow-sm'>
                    <h2 className='text-[18.72px] font-bold text-foreground'>{features.title}</h2>
                    <p className='text-muted-foreground text-[14px] '>{features.description}</p>
                </div>
            ))}
          </div>
          <div className='pt-8'>
            <Link to="/editor">
              <button className='bg-primary font-[500] leading-[1.42857] text-[14px] py-2 px-4 rounded-[8px] text-primary-foreground'>Start Writing</button>
            </Link>
          </div>
        </div>
  )
}

export default HomePage
