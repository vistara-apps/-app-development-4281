import React, { useState } from 'react'
import { Send, Heart, MessageCircle } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'

export const CommentThread = ({ matchId, variant = 'expanded' }) => {
  const [newComment, setNewComment] = useState('')
  const [comments, setComments] = useState([
    {
      id: '1',
      userId: 'user1',
      username: 'FootballFan123',
      text: 'What a goal! Incredible strike from outside the box!',
      timestamp: new Date(Date.now() - 300000).toISOString(),
      likes: 12,
      replies: 3
    },
    {
      id: '2',
      userId: 'user2',
      username: 'SoccerExpert',
      text: 'The referee should have given a penalty there. Clear foul in the box.',
      timestamp: new Date(Date.now() - 600000).toISOString(),
      likes: 8,
      replies: 1
    },
    {
      id: '3',
      userId: 'user3',
      username: 'MatchAnalyst',
      text: 'Home team is dominating possession but struggling to create clear chances.',
      timestamp: new Date(Date.now() - 900000).toISOString(),
      likes: 15,
      replies: 5
    }
  ])

  const { user } = useAuth()

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!newComment.trim()) return

    const comment = {
      id: Date.now().toString(),
      userId: user.userId,
      username: user.username,
      text: newComment,
      timestamp: new Date().toISOString(),
      likes: 0,
      replies: 0
    }

    setComments([comment, ...comments])
    setNewComment('')
  }

  const formatTime = (timestamp) => {
    const now = new Date()
    const commentTime = new Date(timestamp)
    const diffInMinutes = Math.floor((now - commentTime) / (1000 * 60))
    
    if (diffInMinutes < 1) return 'Just now'
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`
    return `${Math.floor(diffInMinutes / 1440)}d ago`
  }

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="flex space-x-3">
          <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
            <span className="text-sm font-bold text-white">
              {user?.username?.[0]?.toUpperCase()}
            </span>
          </div>
          <div className="flex-1">
            <textarea
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Share your thoughts about this match..."
              className="w-full bg-bg border border-surface rounded-lg px-4 py-3 text-textPrimary placeholder-textSecondary focus:outline-none focus:border-primary resize-none"
              rows={3}
            />
          </div>
        </div>
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={!newComment.trim()}
            className="btn-primary disabled:opacity-50 flex items-center space-x-2"
          >
            <Send className="w-4 h-4" />
            <span>Post Comment</span>
          </button>
        </div>
      </form>

      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-textPrimary">
          Discussion ({comments.length})
        </h3>
        
        {comments.map((comment) => (
          <div key={comment.id} className="bg-bg rounded-lg p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
                  <span className="text-sm font-bold text-white">
                    {comment.username[0].toUpperCase()}
                  </span>
                </div>
                <div>
                  <span className="font-medium text-textPrimary">{comment.username}</span>
                  <span className="text-textSecondary text-sm ml-2">
                    {formatTime(comment.timestamp)}
                  </span>
                </div>
              </div>
            </div>
            
            <p className="text-textPrimary">{comment.text}</p>
            
            <div className="flex items-center space-x-4">
              <button className="flex items-center space-x-1 text-textSecondary hover:text-accent transition-colors">
                <Heart className="w-4 h-4" />
                <span className="text-sm">{comment.likes}</span>
              </button>
              <button className="flex items-center space-x-1 text-textSecondary hover:text-primary transition-colors">
                <MessageCircle className="w-4 h-4" />
                <span className="text-sm">Reply</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}